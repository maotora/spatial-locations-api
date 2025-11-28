import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { PrismaClient } from '../prisma/prisma/generated';
import logger from 'pino';

const prisma = new PrismaClient();
export const router = Router();
const log = logger({ level: 'info' });

// Validation schemas
const geocodeSchema = z.object({
  address: z.string().min(1, 'Address is required'),
  district_name: z.string().optional(),
  limit: z.number().int().positive().max(50).default(10),
});

const reverseGeocodeSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  radius: z.number().positive().default(1000), // Radius in meters
  type: z.enum(['country', 'region', 'district', 'ward', 'place']).optional(),
  limit: z.number().int().positive().max(50).default(5),
});

// Root route
router.get('/', (req: Request, res: Response) => {
  res.send('Hello World');
});

// Health check
router.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Debug database connection
router.get('/debug-db', async (req: Request, res: Response) => {
  try {
    const result = await prisma.$queryRaw`SELECT current_database() AS db, current_schema() AS schema`;
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: 'Debug failed', message: error.message });
  }
});

// Geocode: Original implementation
router.post('/geocode', async (req: Request, res: Response) => {
  try {
    const { address, district_name, limit } = geocodeSchema.parse(req.body);
    let query = `
      SELECT
        'country' AS type,
        id,
        name,
        ST_AsGeoJSON(geom) AS geometry
      FROM public.countries
      WHERE name ILIKE $1 OR nicename ILIKE $1
      UNION ALL
      SELECT
        'region' AS type,
        region_code AS id,
        region_name AS name,
        ST_AsGeoJSON(geom) AS geometry
      FROM public.regions
      WHERE region_name ILIKE $1
      UNION ALL
      SELECT
        'district' AS type,
        district_code AS id,
        district_name AS name,
        ST_AsGeoJSON(geom) AS geometry
      FROM public.districts
      WHERE district_name ILIKE $1
      UNION ALL
      SELECT
        'ward' AS type,
        ward_code AS id,
        ward_name AS name,
        ST_AsGeoJSON(geom) AS geometry
      FROM public.wards
      WHERE ward_name ILIKE $1
    `;
    let params: any[] = [`%${address}%`];
    if (district_name) {
      query = `
        SELECT
          'ward' AS type,
          ward_code AS id,
          ward_name AS name,
          ST_AsGeoJSON(geom) AS geometry
        FROM public.wards
        WHERE ward_name ILIKE $1
        AND district_id IN (
          SELECT district_code
          FROM public.districts
          WHERE district_name ILIKE $2
        )
      `;
      params = [`%${address}%`, `%${district_name}%`];
    }
    query += `
      UNION ALL
      SELECT
        'place' AS type,
        id,
        place_name AS name,
        ST_AsGeoJSON(geom) AS geometry
      FROM public.places
      WHERE place_name ILIKE $${params.length + 1}
      LIMIT $${params.length + 2}
    `;
    params.push(`%${address}%`, limit);
    log.info({ query, params }, 'Executing geocode query');
    const locations = await prisma.$queryRawUnsafe(query, ...params);
    res.json(locations);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: error.errors });
    } else {
      log.error({ error: error.message, stack: error.stack, query: 'geocode' }, 'Geocode error');
      res.status(500).json({ error: 'Internal server error', message: error.message });
    }
  }
});

// Reverse geocode: Fixed implementation with radius in meters
router.post('/reverse-geocode', async (req: Request, res: Response) => {
  try {
    const { latitude, longitude, radius, type, limit } = reverseGeocodeSchema.parse(req.body);
    let query = `
      SELECT
        type, id, name, geometry,
        distance,
        country_name, region_name, district_name, ward_name, place_name
      FROM (
        SELECT
          'country' AS type,
          id,
          name,
          ST_AsGeoJSON(geom) AS geometry,
          ST_Distance(
            geom::geography,
            ST_SetSRID(ST_MakePoint($2, $1), 4326)::geography
          ) AS distance,
          name AS country_name,
          NULL AS region_name,
          NULL AS district_name,
          NULL AS ward_name,
          NULL AS place_name
        FROM public.countries
        WHERE ST_DWithin(geom::geography, ST_SetSRID(ST_MakePoint($2, $1), 4326)::geography, $3)
        ${type && type !== 'country' ? 'AND 1=0' : ''}
        UNION ALL
        SELECT
          'region' AS type,
          region_code AS id,
          region_name AS name,
          ST_AsGeoJSON(geom) AS geometry,
          ST_Distance(
            geom::geography,
            ST_SetSRID(ST_MakePoint($2, $1), 4326)::geography
          ) AS distance,
          COALESCE((SELECT name FROM public.countries WHERE id = regions.country_id), 'Unknown') AS country_name,
          region_name,
          NULL AS district_name,
          NULL AS ward_name,
          NULL AS place_name
        FROM public.regions
        WHERE ST_DWithin(geom::geography, ST_SetSRID(ST_MakePoint($2, $1), 4326)::geography, $3)
        ${type && type !== 'region' ? 'AND 1=0' : ''}
        UNION ALL
        SELECT
          'district' AS type,
          district_code AS id,
          district_name AS name,
          ST_AsGeoJSON(geom) AS geometry,
          ST_Distance(
            geom::geography,
            ST_SetSRID(ST_MakePoint($2, $1), 4326)::geography
          ) AS distance,
          COALESCE((SELECT name FROM public.countries WHERE id = districts.country_id), 'Unknown') AS country_name,
          COALESCE((SELECT region_name FROM public.regions WHERE region_code = districts.region_id), 'Unknown') AS region_name,
          district_name,
          NULL AS ward_name,
          NULL AS place_name
        FROM public.districts
        WHERE ST_DWithin(geom::geography, ST_SetSRID(ST_MakePoint($2, $1), 4326)::geography, $3)
        ${type && type !== 'district' ? 'AND 1=0' : ''}
        UNION ALL
        SELECT
          'ward' AS type,
          ward_code AS id,
          ward_name AS name,
          ST_AsGeoJSON(geom) AS geometry,
          ST_Distance(
            geom::geography,
            ST_SetSRID(ST_MakePoint($2, $1), 4326)::geography
          ) AS distance,
          COALESCE((SELECT name FROM public.countries WHERE id = wards.country_id), 'Unknown') AS country_name,
          COALESCE((SELECT region_name FROM public.regions WHERE region_code = wards.region_id), 'Unknown') AS region_name,
          COALESCE((SELECT district_name FROM public.districts WHERE district_code = wards.district_id), 'Unknown') AS district_name,
          ward_name,
          NULL AS place_name
        FROM public.wards
        WHERE ST_DWithin(geom::geography, ST_SetSRID(ST_MakePoint($2, $1), 4326)::geography, $3)
        ${type && type !== 'ward' ? 'AND 1=0' : ''}
        UNION ALL
        SELECT
          'place' AS type,
          id,
          place_name AS name,
          ST_AsGeoJSON(geom) AS geometry,
          ST_Distance(
            geom::geography,
            ST_SetSRID(ST_MakePoint($2, $1), 4326)::geography
          ) AS distance,
          COALESCE((SELECT name FROM public.countries WHERE id = places.country_id), 'Unknown') AS country_name,
          COALESCE((SELECT region_name FROM public.regions WHERE region_code = places.region_id), 'Unknown') AS region_name,
          COALESCE((SELECT district_name FROM public.districts WHERE district_code = places.district_id), 'Unknown') AS district_name,
          COALESCE((SELECT ward_name FROM public.wards WHERE ward_code = places.ward_id), 'Unknown') AS ward_name,
          place_name
        FROM public.places
        WHERE ST_DWithin(geom::geography, ST_SetSRID(ST_MakePoint($2, $1), 4326)::geography, $3)
        ${type && type !== 'place' ? 'AND 1=0' : ''}
      ) AS combined
      ORDER BY distance ASC
      LIMIT $4
    `;
    log.info({ query, params: [latitude, longitude, radius, limit] }, 'Executing reverse-geocode query');
    const locations = await prisma.$queryRawUnsafe(query, latitude, longitude, radius, limit);
    res.json(locations);
  } catch (error: any) {
    log.error({ error: error.message, stack: error.stack, query: 'reverse-geocode' }, 'Reverse geocode error');
    res.status(500).json({ error: 'Internal server error', message: error.message });
  }
});

// Cleanup Prisma client on server shutdown
process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
