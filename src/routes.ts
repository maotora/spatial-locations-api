import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { PrismaClient } from '../prisma/prisma/generated';

const prisma = new PrismaClient();
export const router = Router();

// Validation schemas
const geocodeSchema = z.object({
  address: z.string().min(1, 'Address is required'),
  limit: z.number().int().positive().default(5),
});

const reverseGeocodeSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  radius: z.number().positive().default(1000), // meters
});

// Root route
router.get('/', (req: Request, res: Response) => {
  res.send('Hello World');
});

// Health check
router.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Geocode: Search across all location tables by name
router.post('/geocode', async (req: Request, res: Response) => {
  try {
    const { address, limit } = geocodeSchema.parse(req.body);
    const query = `
      SELECT
        'country' AS type, id, name, ST_AsGeoJSON(geom) AS geometry
      FROM countries
      WHERE name ILIKE $1 OR nicename ILIKE $1
      UNION ALL
      SELECT
        'region' AS type, region_code AS id, region_name AS name, ST_AsGeoJSON(geom) AS geometry
      FROM regions
      WHERE region_name ILIKE $1
      UNION ALL
      SELECT
        'district' AS type, district_code AS id, district_name AS name, ST_AsGeoJSON(geom) AS geometry
      FROM districts
      WHERE district_name ILIKE $1
      UNION ALL
      SELECT
        'ward' AS type, ward_code AS id, ward_name AS name, ST_AsGeoJSON(geom) AS geometry
      FROM wards
      WHERE ward_name ILIKE $1
      UNION ALL
      SELECT
        'place' AS type, id, place_name AS name, ST_AsGeoJSON(geom) AS geometry
      FROM places
      WHERE place_name ILIKE $1
      LIMIT $2
    `;
    const locations = await prisma.$queryRawUnsafe(query, `%${address}%`, limit);
    res.json(locations);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: error.errors });
    } else {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
});

// Reverse geocode: Find nearest location across all tables
router.post('/reverse-geocode', async (req: Request, res: Response) => {
  try {
    const { latitude, longitude, radius } = reverseGeocodeSchema.parse(req.body);
    const query = `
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
            geom,
            ST_SetSRID(ST_MakePoint($2, $1), 4326)
          ) AS distance,
          name AS country_name,
          NULL AS region_name,
          NULL AS district_name,
          NULL AS ward_name,
          NULL AS place_name
        FROM countries
        WHERE ST_DWithin(geom, ST_SetSRID(ST_MakePoint($2, $1), 4326), $3)
        UNION ALL
        SELECT
          'region' AS type,
          region_code AS id,
          region_name AS name,
          ST_AsGeoJSON(geom) AS geometry,
          ST_Distance(
            geom,
            ST_SetSRID(ST_MakePoint($2, $1), 4326)
          ) AS distance,
          (SELECT name FROM countries WHERE id = regions.country_id) AS country_name,
          region_name,
          NULL AS district_name,
          NULL AS ward_name,
          NULL AS place_name
        FROM regions
        WHERE ST_DWithin(geom, ST_SetSRID(ST_MakePoint($2, $1), 4326), $3)
        UNION ALL
        SELECT
          'district' AS type,
          district_code AS id,
          district_name AS name,
          ST_AsGeoJSON(geom) AS geometry,
          ST_Distance(
            geom,
            ST_SetSRID(ST_MakePoint($2, $1), 4326)
          ) AS distance,
          (SELECT name FROM countries WHERE id = districts.country_id) AS country_name,
          (SELECT region_name FROM regions WHERE region_code = districts.region_id) AS region_name,
          district_name,
          NULL AS ward_name,
          NULL AS place_name
        FROM districts
        WHERE ST_DWithin(geom, ST_SetSRID(ST_MakePoint($2, $1), 4326), $3)
        UNION ALL
        SELECT
          'ward' AS type,
          ward_code AS id,
          ward_name AS name,
          ST_AsGeoJSON(geom) AS geometry,
          ST_Distance(
            geom,
            ST_SetSRID(ST_MakePoint($2, $1), 4326)
          ) AS distance,
          (SELECT name FROM countries WHERE id = wards.country_id) AS country_name,
          (SELECT region_name FROM regions WHERE region_code = wards.region_id) AS region_name,
          (SELECT district_name FROM districts WHERE district_code = wards.district_id) AS district_name,
          ward_name,
          NULL AS place_name
        FROM wards
        WHERE ST_DWithin(geom, ST_SetSRID(ST_MakePoint($2, $1), 4326), $3)
        UNION ALL
        SELECT
          'place' AS type,
          id,
          place_name AS name,
          ST_AsGeoJSON(geom) AS geometry,
          ST_Distance(
            geom,
            ST_SetSRID(ST_MakePoint($2, $1), 4326)
          ) AS distance,
          (SELECT name FROM countries WHERE id = places.country_id) AS country_name,
          (SELECT region_name FROM regions WHERE region_code = places.region_id) AS region_name,
          (SELECT district_name FROM districts WHERE district_code = places.district_id) AS district_name,
          (SELECT ward_name FROM wards WHERE ward_code = places.ward_id) AS ward_name,
          place_name
        FROM places
        WHERE ST_DWithin(geom, ST_SetSRID(ST_MakePoint($2, $1), 4326), $3)
      ) AS combined
      ORDER BY distance
      LIMIT 1
    `;
    const locations = await prisma.$queryRawUnsafe(query, latitude, longitude, radius);
    res.json(locations);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: error.errors });
    } else {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
});
