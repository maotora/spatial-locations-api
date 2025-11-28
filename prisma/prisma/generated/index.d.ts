
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model countries
 * 
 */
export type countries = $Result.DefaultSelection<Prisma.$countriesPayload>
/**
 * Model districts
 * 
 */
export type districts = $Result.DefaultSelection<Prisma.$districtsPayload>
/**
 * Model general
 * 
 */
export type general = $Result.DefaultSelection<Prisma.$generalPayload>
/**
 * Model places
 * 
 */
export type places = $Result.DefaultSelection<Prisma.$placesPayload>
/**
 * Model regions
 * 
 */
export type regions = $Result.DefaultSelection<Prisma.$regionsPayload>
/**
 * Model spatial_ref_sys
 * This table contains check constraints and requires additional setup for migrations. Visit https://pris.ly/d/check-constraints for more info.
 */
export type spatial_ref_sys = $Result.DefaultSelection<Prisma.$spatial_ref_sysPayload>
/**
 * Model wards
 * 
 */
export type wards = $Result.DefaultSelection<Prisma.$wardsPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Countries
 * const countries = await prisma.countries.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Countries
   * const countries = await prisma.countries.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.countries`: Exposes CRUD operations for the **countries** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Countries
    * const countries = await prisma.countries.findMany()
    * ```
    */
  get countries(): Prisma.countriesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.districts`: Exposes CRUD operations for the **districts** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Districts
    * const districts = await prisma.districts.findMany()
    * ```
    */
  get districts(): Prisma.districtsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.general`: Exposes CRUD operations for the **general** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Generals
    * const generals = await prisma.general.findMany()
    * ```
    */
  get general(): Prisma.generalDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.places`: Exposes CRUD operations for the **places** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Places
    * const places = await prisma.places.findMany()
    * ```
    */
  get places(): Prisma.placesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.regions`: Exposes CRUD operations for the **regions** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Regions
    * const regions = await prisma.regions.findMany()
    * ```
    */
  get regions(): Prisma.regionsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.spatial_ref_sys`: Exposes CRUD operations for the **spatial_ref_sys** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Spatial_ref_sys
    * const spatial_ref_sys = await prisma.spatial_ref_sys.findMany()
    * ```
    */
  get spatial_ref_sys(): Prisma.spatial_ref_sysDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.wards`: Exposes CRUD operations for the **wards** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Wards
    * const wards = await prisma.wards.findMany()
    * ```
    */
  get wards(): Prisma.wardsDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.8.2
   * Query Engine version: 2060c79ba17c6bb9f5823312b6f6b7f4a845738e
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    countries: 'countries',
    districts: 'districts',
    general: 'general',
    places: 'places',
    regions: 'regions',
    spatial_ref_sys: 'spatial_ref_sys',
    wards: 'wards'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "countries" | "districts" | "general" | "places" | "regions" | "spatial_ref_sys" | "wards"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      countries: {
        payload: Prisma.$countriesPayload<ExtArgs>
        fields: Prisma.countriesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.countriesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$countriesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.countriesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$countriesPayload>
          }
          findFirst: {
            args: Prisma.countriesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$countriesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.countriesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$countriesPayload>
          }
          findMany: {
            args: Prisma.countriesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$countriesPayload>[]
          }
          create: {
            args: Prisma.countriesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$countriesPayload>
          }
          createMany: {
            args: Prisma.countriesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.countriesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$countriesPayload>[]
          }
          delete: {
            args: Prisma.countriesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$countriesPayload>
          }
          update: {
            args: Prisma.countriesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$countriesPayload>
          }
          deleteMany: {
            args: Prisma.countriesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.countriesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.countriesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$countriesPayload>[]
          }
          upsert: {
            args: Prisma.countriesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$countriesPayload>
          }
          aggregate: {
            args: Prisma.CountriesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCountries>
          }
          groupBy: {
            args: Prisma.countriesGroupByArgs<ExtArgs>
            result: $Utils.Optional<CountriesGroupByOutputType>[]
          }
          count: {
            args: Prisma.countriesCountArgs<ExtArgs>
            result: $Utils.Optional<CountriesCountAggregateOutputType> | number
          }
        }
      }
      districts: {
        payload: Prisma.$districtsPayload<ExtArgs>
        fields: Prisma.districtsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.districtsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$districtsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.districtsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$districtsPayload>
          }
          findFirst: {
            args: Prisma.districtsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$districtsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.districtsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$districtsPayload>
          }
          findMany: {
            args: Prisma.districtsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$districtsPayload>[]
          }
          create: {
            args: Prisma.districtsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$districtsPayload>
          }
          createMany: {
            args: Prisma.districtsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.districtsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$districtsPayload>[]
          }
          delete: {
            args: Prisma.districtsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$districtsPayload>
          }
          update: {
            args: Prisma.districtsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$districtsPayload>
          }
          deleteMany: {
            args: Prisma.districtsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.districtsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.districtsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$districtsPayload>[]
          }
          upsert: {
            args: Prisma.districtsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$districtsPayload>
          }
          aggregate: {
            args: Prisma.DistrictsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDistricts>
          }
          groupBy: {
            args: Prisma.districtsGroupByArgs<ExtArgs>
            result: $Utils.Optional<DistrictsGroupByOutputType>[]
          }
          count: {
            args: Prisma.districtsCountArgs<ExtArgs>
            result: $Utils.Optional<DistrictsCountAggregateOutputType> | number
          }
        }
      }
      general: {
        payload: Prisma.$generalPayload<ExtArgs>
        fields: Prisma.generalFieldRefs
        operations: {
          findUnique: {
            args: Prisma.generalFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$generalPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.generalFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$generalPayload>
          }
          findFirst: {
            args: Prisma.generalFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$generalPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.generalFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$generalPayload>
          }
          findMany: {
            args: Prisma.generalFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$generalPayload>[]
          }
          create: {
            args: Prisma.generalCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$generalPayload>
          }
          createMany: {
            args: Prisma.generalCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.generalCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$generalPayload>[]
          }
          delete: {
            args: Prisma.generalDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$generalPayload>
          }
          update: {
            args: Prisma.generalUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$generalPayload>
          }
          deleteMany: {
            args: Prisma.generalDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.generalUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.generalUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$generalPayload>[]
          }
          upsert: {
            args: Prisma.generalUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$generalPayload>
          }
          aggregate: {
            args: Prisma.GeneralAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGeneral>
          }
          groupBy: {
            args: Prisma.generalGroupByArgs<ExtArgs>
            result: $Utils.Optional<GeneralGroupByOutputType>[]
          }
          count: {
            args: Prisma.generalCountArgs<ExtArgs>
            result: $Utils.Optional<GeneralCountAggregateOutputType> | number
          }
        }
      }
      places: {
        payload: Prisma.$placesPayload<ExtArgs>
        fields: Prisma.placesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.placesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$placesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.placesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$placesPayload>
          }
          findFirst: {
            args: Prisma.placesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$placesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.placesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$placesPayload>
          }
          findMany: {
            args: Prisma.placesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$placesPayload>[]
          }
          create: {
            args: Prisma.placesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$placesPayload>
          }
          createMany: {
            args: Prisma.placesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.placesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$placesPayload>[]
          }
          delete: {
            args: Prisma.placesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$placesPayload>
          }
          update: {
            args: Prisma.placesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$placesPayload>
          }
          deleteMany: {
            args: Prisma.placesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.placesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.placesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$placesPayload>[]
          }
          upsert: {
            args: Prisma.placesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$placesPayload>
          }
          aggregate: {
            args: Prisma.PlacesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePlaces>
          }
          groupBy: {
            args: Prisma.placesGroupByArgs<ExtArgs>
            result: $Utils.Optional<PlacesGroupByOutputType>[]
          }
          count: {
            args: Prisma.placesCountArgs<ExtArgs>
            result: $Utils.Optional<PlacesCountAggregateOutputType> | number
          }
        }
      }
      regions: {
        payload: Prisma.$regionsPayload<ExtArgs>
        fields: Prisma.regionsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.regionsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$regionsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.regionsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$regionsPayload>
          }
          findFirst: {
            args: Prisma.regionsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$regionsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.regionsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$regionsPayload>
          }
          findMany: {
            args: Prisma.regionsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$regionsPayload>[]
          }
          create: {
            args: Prisma.regionsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$regionsPayload>
          }
          createMany: {
            args: Prisma.regionsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.regionsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$regionsPayload>[]
          }
          delete: {
            args: Prisma.regionsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$regionsPayload>
          }
          update: {
            args: Prisma.regionsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$regionsPayload>
          }
          deleteMany: {
            args: Prisma.regionsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.regionsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.regionsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$regionsPayload>[]
          }
          upsert: {
            args: Prisma.regionsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$regionsPayload>
          }
          aggregate: {
            args: Prisma.RegionsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRegions>
          }
          groupBy: {
            args: Prisma.regionsGroupByArgs<ExtArgs>
            result: $Utils.Optional<RegionsGroupByOutputType>[]
          }
          count: {
            args: Prisma.regionsCountArgs<ExtArgs>
            result: $Utils.Optional<RegionsCountAggregateOutputType> | number
          }
        }
      }
      spatial_ref_sys: {
        payload: Prisma.$spatial_ref_sysPayload<ExtArgs>
        fields: Prisma.spatial_ref_sysFieldRefs
        operations: {
          findUnique: {
            args: Prisma.spatial_ref_sysFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spatial_ref_sysPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.spatial_ref_sysFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spatial_ref_sysPayload>
          }
          findFirst: {
            args: Prisma.spatial_ref_sysFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spatial_ref_sysPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.spatial_ref_sysFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spatial_ref_sysPayload>
          }
          findMany: {
            args: Prisma.spatial_ref_sysFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spatial_ref_sysPayload>[]
          }
          create: {
            args: Prisma.spatial_ref_sysCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spatial_ref_sysPayload>
          }
          createMany: {
            args: Prisma.spatial_ref_sysCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.spatial_ref_sysCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spatial_ref_sysPayload>[]
          }
          delete: {
            args: Prisma.spatial_ref_sysDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spatial_ref_sysPayload>
          }
          update: {
            args: Prisma.spatial_ref_sysUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spatial_ref_sysPayload>
          }
          deleteMany: {
            args: Prisma.spatial_ref_sysDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.spatial_ref_sysUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.spatial_ref_sysUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spatial_ref_sysPayload>[]
          }
          upsert: {
            args: Prisma.spatial_ref_sysUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spatial_ref_sysPayload>
          }
          aggregate: {
            args: Prisma.Spatial_ref_sysAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSpatial_ref_sys>
          }
          groupBy: {
            args: Prisma.spatial_ref_sysGroupByArgs<ExtArgs>
            result: $Utils.Optional<Spatial_ref_sysGroupByOutputType>[]
          }
          count: {
            args: Prisma.spatial_ref_sysCountArgs<ExtArgs>
            result: $Utils.Optional<Spatial_ref_sysCountAggregateOutputType> | number
          }
        }
      }
      wards: {
        payload: Prisma.$wardsPayload<ExtArgs>
        fields: Prisma.wardsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.wardsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$wardsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.wardsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$wardsPayload>
          }
          findFirst: {
            args: Prisma.wardsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$wardsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.wardsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$wardsPayload>
          }
          findMany: {
            args: Prisma.wardsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$wardsPayload>[]
          }
          create: {
            args: Prisma.wardsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$wardsPayload>
          }
          createMany: {
            args: Prisma.wardsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.wardsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$wardsPayload>[]
          }
          delete: {
            args: Prisma.wardsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$wardsPayload>
          }
          update: {
            args: Prisma.wardsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$wardsPayload>
          }
          deleteMany: {
            args: Prisma.wardsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.wardsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.wardsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$wardsPayload>[]
          }
          upsert: {
            args: Prisma.wardsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$wardsPayload>
          }
          aggregate: {
            args: Prisma.WardsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWards>
          }
          groupBy: {
            args: Prisma.wardsGroupByArgs<ExtArgs>
            result: $Utils.Optional<WardsGroupByOutputType>[]
          }
          count: {
            args: Prisma.wardsCountArgs<ExtArgs>
            result: $Utils.Optional<WardsCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    countries?: countriesOmit
    districts?: districtsOmit
    general?: generalOmit
    places?: placesOmit
    regions?: regionsOmit
    spatial_ref_sys?: spatial_ref_sysOmit
    wards?: wardsOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type CountriesCountOutputType
   */

  export type CountriesCountOutputType = {
    districts: number
    regions: number
    wards: number
  }

  export type CountriesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    districts?: boolean | CountriesCountOutputTypeCountDistrictsArgs
    regions?: boolean | CountriesCountOutputTypeCountRegionsArgs
    wards?: boolean | CountriesCountOutputTypeCountWardsArgs
  }

  // Custom InputTypes
  /**
   * CountriesCountOutputType without action
   */
  export type CountriesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CountriesCountOutputType
     */
    select?: CountriesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CountriesCountOutputType without action
   */
  export type CountriesCountOutputTypeCountDistrictsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: districtsWhereInput
  }

  /**
   * CountriesCountOutputType without action
   */
  export type CountriesCountOutputTypeCountRegionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: regionsWhereInput
  }

  /**
   * CountriesCountOutputType without action
   */
  export type CountriesCountOutputTypeCountWardsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: wardsWhereInput
  }


  /**
   * Count Type DistrictsCountOutputType
   */

  export type DistrictsCountOutputType = {
    wards: number
  }

  export type DistrictsCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    wards?: boolean | DistrictsCountOutputTypeCountWardsArgs
  }

  // Custom InputTypes
  /**
   * DistrictsCountOutputType without action
   */
  export type DistrictsCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DistrictsCountOutputType
     */
    select?: DistrictsCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DistrictsCountOutputType without action
   */
  export type DistrictsCountOutputTypeCountWardsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: wardsWhereInput
  }


  /**
   * Count Type GeneralCountOutputType
   */

  export type GeneralCountOutputType = {
    districts: number
    places: number
    regions: number
    wards: number
  }

  export type GeneralCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    districts?: boolean | GeneralCountOutputTypeCountDistrictsArgs
    places?: boolean | GeneralCountOutputTypeCountPlacesArgs
    regions?: boolean | GeneralCountOutputTypeCountRegionsArgs
    wards?: boolean | GeneralCountOutputTypeCountWardsArgs
  }

  // Custom InputTypes
  /**
   * GeneralCountOutputType without action
   */
  export type GeneralCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralCountOutputType
     */
    select?: GeneralCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * GeneralCountOutputType without action
   */
  export type GeneralCountOutputTypeCountDistrictsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: districtsWhereInput
  }

  /**
   * GeneralCountOutputType without action
   */
  export type GeneralCountOutputTypeCountPlacesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: placesWhereInput
  }

  /**
   * GeneralCountOutputType without action
   */
  export type GeneralCountOutputTypeCountRegionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: regionsWhereInput
  }

  /**
   * GeneralCountOutputType without action
   */
  export type GeneralCountOutputTypeCountWardsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: wardsWhereInput
  }


  /**
   * Count Type RegionsCountOutputType
   */

  export type RegionsCountOutputType = {
    districts: number
    wards: number
  }

  export type RegionsCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    districts?: boolean | RegionsCountOutputTypeCountDistrictsArgs
    wards?: boolean | RegionsCountOutputTypeCountWardsArgs
  }

  // Custom InputTypes
  /**
   * RegionsCountOutputType without action
   */
  export type RegionsCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegionsCountOutputType
     */
    select?: RegionsCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RegionsCountOutputType without action
   */
  export type RegionsCountOutputTypeCountDistrictsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: districtsWhereInput
  }

  /**
   * RegionsCountOutputType without action
   */
  export type RegionsCountOutputTypeCountWardsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: wardsWhereInput
  }


  /**
   * Models
   */

  /**
   * Model countries
   */

  export type AggregateCountries = {
    _count: CountriesCountAggregateOutputType | null
    _avg: CountriesAvgAggregateOutputType | null
    _sum: CountriesSumAggregateOutputType | null
    _min: CountriesMinAggregateOutputType | null
    _max: CountriesMaxAggregateOutputType | null
  }

  export type CountriesAvgAggregateOutputType = {
    id: number | null
    numcode: number | null
    phonecode: number | null
  }

  export type CountriesSumAggregateOutputType = {
    id: number | null
    numcode: number | null
    phonecode: number | null
  }

  export type CountriesMinAggregateOutputType = {
    id: number | null
    iso: string | null
    name: string | null
    nicename: string | null
    iso3: string | null
    numcode: number | null
    phonecode: number | null
  }

  export type CountriesMaxAggregateOutputType = {
    id: number | null
    iso: string | null
    name: string | null
    nicename: string | null
    iso3: string | null
    numcode: number | null
    phonecode: number | null
  }

  export type CountriesCountAggregateOutputType = {
    id: number
    iso: number
    name: number
    nicename: number
    iso3: number
    numcode: number
    phonecode: number
    _all: number
  }


  export type CountriesAvgAggregateInputType = {
    id?: true
    numcode?: true
    phonecode?: true
  }

  export type CountriesSumAggregateInputType = {
    id?: true
    numcode?: true
    phonecode?: true
  }

  export type CountriesMinAggregateInputType = {
    id?: true
    iso?: true
    name?: true
    nicename?: true
    iso3?: true
    numcode?: true
    phonecode?: true
  }

  export type CountriesMaxAggregateInputType = {
    id?: true
    iso?: true
    name?: true
    nicename?: true
    iso3?: true
    numcode?: true
    phonecode?: true
  }

  export type CountriesCountAggregateInputType = {
    id?: true
    iso?: true
    name?: true
    nicename?: true
    iso3?: true
    numcode?: true
    phonecode?: true
    _all?: true
  }

  export type CountriesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which countries to aggregate.
     */
    where?: countriesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of countries to fetch.
     */
    orderBy?: countriesOrderByWithRelationInput | countriesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: countriesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` countries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` countries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned countries
    **/
    _count?: true | CountriesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CountriesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CountriesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CountriesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CountriesMaxAggregateInputType
  }

  export type GetCountriesAggregateType<T extends CountriesAggregateArgs> = {
        [P in keyof T & keyof AggregateCountries]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCountries[P]>
      : GetScalarType<T[P], AggregateCountries[P]>
  }




  export type countriesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: countriesWhereInput
    orderBy?: countriesOrderByWithAggregationInput | countriesOrderByWithAggregationInput[]
    by: CountriesScalarFieldEnum[] | CountriesScalarFieldEnum
    having?: countriesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CountriesCountAggregateInputType | true
    _avg?: CountriesAvgAggregateInputType
    _sum?: CountriesSumAggregateInputType
    _min?: CountriesMinAggregateInputType
    _max?: CountriesMaxAggregateInputType
  }

  export type CountriesGroupByOutputType = {
    id: number
    iso: string
    name: string
    nicename: string
    iso3: string | null
    numcode: number | null
    phonecode: number
    _count: CountriesCountAggregateOutputType | null
    _avg: CountriesAvgAggregateOutputType | null
    _sum: CountriesSumAggregateOutputType | null
    _min: CountriesMinAggregateOutputType | null
    _max: CountriesMaxAggregateOutputType | null
  }

  type GetCountriesGroupByPayload<T extends countriesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CountriesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CountriesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CountriesGroupByOutputType[P]>
            : GetScalarType<T[P], CountriesGroupByOutputType[P]>
        }
      >
    >


  export type countriesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    iso?: boolean
    name?: boolean
    nicename?: boolean
    iso3?: boolean
    numcode?: boolean
    phonecode?: boolean
    districts?: boolean | countries$districtsArgs<ExtArgs>
    regions?: boolean | countries$regionsArgs<ExtArgs>
    wards?: boolean | countries$wardsArgs<ExtArgs>
    _count?: boolean | CountriesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["countries"]>

  export type countriesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    iso?: boolean
    name?: boolean
    nicename?: boolean
    iso3?: boolean
    numcode?: boolean
    phonecode?: boolean
  }, ExtArgs["result"]["countries"]>

  export type countriesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    iso?: boolean
    name?: boolean
    nicename?: boolean
    iso3?: boolean
    numcode?: boolean
    phonecode?: boolean
  }, ExtArgs["result"]["countries"]>

  export type countriesSelectScalar = {
    id?: boolean
    iso?: boolean
    name?: boolean
    nicename?: boolean
    iso3?: boolean
    numcode?: boolean
    phonecode?: boolean
  }

  export type countriesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "iso" | "name" | "nicename" | "iso3" | "numcode" | "phonecode", ExtArgs["result"]["countries"]>
  export type countriesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    districts?: boolean | countries$districtsArgs<ExtArgs>
    regions?: boolean | countries$regionsArgs<ExtArgs>
    wards?: boolean | countries$wardsArgs<ExtArgs>
    _count?: boolean | CountriesCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type countriesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type countriesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $countriesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "countries"
    objects: {
      districts: Prisma.$districtsPayload<ExtArgs>[]
      regions: Prisma.$regionsPayload<ExtArgs>[]
      wards: Prisma.$wardsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      iso: string
      name: string
      nicename: string
      iso3: string | null
      numcode: number | null
      phonecode: number
    }, ExtArgs["result"]["countries"]>
    composites: {}
  }

  type countriesGetPayload<S extends boolean | null | undefined | countriesDefaultArgs> = $Result.GetResult<Prisma.$countriesPayload, S>

  type countriesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<countriesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CountriesCountAggregateInputType | true
    }

  export interface countriesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['countries'], meta: { name: 'countries' } }
    /**
     * Find zero or one Countries that matches the filter.
     * @param {countriesFindUniqueArgs} args - Arguments to find a Countries
     * @example
     * // Get one Countries
     * const countries = await prisma.countries.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends countriesFindUniqueArgs>(args: SelectSubset<T, countriesFindUniqueArgs<ExtArgs>>): Prisma__countriesClient<$Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Countries that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {countriesFindUniqueOrThrowArgs} args - Arguments to find a Countries
     * @example
     * // Get one Countries
     * const countries = await prisma.countries.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends countriesFindUniqueOrThrowArgs>(args: SelectSubset<T, countriesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__countriesClient<$Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Countries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {countriesFindFirstArgs} args - Arguments to find a Countries
     * @example
     * // Get one Countries
     * const countries = await prisma.countries.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends countriesFindFirstArgs>(args?: SelectSubset<T, countriesFindFirstArgs<ExtArgs>>): Prisma__countriesClient<$Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Countries that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {countriesFindFirstOrThrowArgs} args - Arguments to find a Countries
     * @example
     * // Get one Countries
     * const countries = await prisma.countries.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends countriesFindFirstOrThrowArgs>(args?: SelectSubset<T, countriesFindFirstOrThrowArgs<ExtArgs>>): Prisma__countriesClient<$Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Countries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {countriesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Countries
     * const countries = await prisma.countries.findMany()
     * 
     * // Get first 10 Countries
     * const countries = await prisma.countries.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const countriesWithIdOnly = await prisma.countries.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends countriesFindManyArgs>(args?: SelectSubset<T, countriesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Countries.
     * @param {countriesCreateArgs} args - Arguments to create a Countries.
     * @example
     * // Create one Countries
     * const Countries = await prisma.countries.create({
     *   data: {
     *     // ... data to create a Countries
     *   }
     * })
     * 
     */
    create<T extends countriesCreateArgs>(args: SelectSubset<T, countriesCreateArgs<ExtArgs>>): Prisma__countriesClient<$Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Countries.
     * @param {countriesCreateManyArgs} args - Arguments to create many Countries.
     * @example
     * // Create many Countries
     * const countries = await prisma.countries.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends countriesCreateManyArgs>(args?: SelectSubset<T, countriesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Countries and returns the data saved in the database.
     * @param {countriesCreateManyAndReturnArgs} args - Arguments to create many Countries.
     * @example
     * // Create many Countries
     * const countries = await prisma.countries.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Countries and only return the `id`
     * const countriesWithIdOnly = await prisma.countries.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends countriesCreateManyAndReturnArgs>(args?: SelectSubset<T, countriesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Countries.
     * @param {countriesDeleteArgs} args - Arguments to delete one Countries.
     * @example
     * // Delete one Countries
     * const Countries = await prisma.countries.delete({
     *   where: {
     *     // ... filter to delete one Countries
     *   }
     * })
     * 
     */
    delete<T extends countriesDeleteArgs>(args: SelectSubset<T, countriesDeleteArgs<ExtArgs>>): Prisma__countriesClient<$Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Countries.
     * @param {countriesUpdateArgs} args - Arguments to update one Countries.
     * @example
     * // Update one Countries
     * const countries = await prisma.countries.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends countriesUpdateArgs>(args: SelectSubset<T, countriesUpdateArgs<ExtArgs>>): Prisma__countriesClient<$Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Countries.
     * @param {countriesDeleteManyArgs} args - Arguments to filter Countries to delete.
     * @example
     * // Delete a few Countries
     * const { count } = await prisma.countries.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends countriesDeleteManyArgs>(args?: SelectSubset<T, countriesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Countries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {countriesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Countries
     * const countries = await prisma.countries.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends countriesUpdateManyArgs>(args: SelectSubset<T, countriesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Countries and returns the data updated in the database.
     * @param {countriesUpdateManyAndReturnArgs} args - Arguments to update many Countries.
     * @example
     * // Update many Countries
     * const countries = await prisma.countries.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Countries and only return the `id`
     * const countriesWithIdOnly = await prisma.countries.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends countriesUpdateManyAndReturnArgs>(args: SelectSubset<T, countriesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Countries.
     * @param {countriesUpsertArgs} args - Arguments to update or create a Countries.
     * @example
     * // Update or create a Countries
     * const countries = await prisma.countries.upsert({
     *   create: {
     *     // ... data to create a Countries
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Countries we want to update
     *   }
     * })
     */
    upsert<T extends countriesUpsertArgs>(args: SelectSubset<T, countriesUpsertArgs<ExtArgs>>): Prisma__countriesClient<$Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Countries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {countriesCountArgs} args - Arguments to filter Countries to count.
     * @example
     * // Count the number of Countries
     * const count = await prisma.countries.count({
     *   where: {
     *     // ... the filter for the Countries we want to count
     *   }
     * })
    **/
    count<T extends countriesCountArgs>(
      args?: Subset<T, countriesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CountriesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Countries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CountriesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CountriesAggregateArgs>(args: Subset<T, CountriesAggregateArgs>): Prisma.PrismaPromise<GetCountriesAggregateType<T>>

    /**
     * Group by Countries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {countriesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends countriesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: countriesGroupByArgs['orderBy'] }
        : { orderBy?: countriesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, countriesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCountriesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the countries model
   */
  readonly fields: countriesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for countries.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__countriesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    districts<T extends countries$districtsArgs<ExtArgs> = {}>(args?: Subset<T, countries$districtsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$districtsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    regions<T extends countries$regionsArgs<ExtArgs> = {}>(args?: Subset<T, countries$regionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$regionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    wards<T extends countries$wardsArgs<ExtArgs> = {}>(args?: Subset<T, countries$wardsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$wardsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the countries model
   */
  interface countriesFieldRefs {
    readonly id: FieldRef<"countries", 'Int'>
    readonly iso: FieldRef<"countries", 'String'>
    readonly name: FieldRef<"countries", 'String'>
    readonly nicename: FieldRef<"countries", 'String'>
    readonly iso3: FieldRef<"countries", 'String'>
    readonly numcode: FieldRef<"countries", 'Int'>
    readonly phonecode: FieldRef<"countries", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * countries findUnique
   */
  export type countriesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the countries
     */
    select?: countriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the countries
     */
    omit?: countriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: countriesInclude<ExtArgs> | null
    /**
     * Filter, which countries to fetch.
     */
    where: countriesWhereUniqueInput
  }

  /**
   * countries findUniqueOrThrow
   */
  export type countriesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the countries
     */
    select?: countriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the countries
     */
    omit?: countriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: countriesInclude<ExtArgs> | null
    /**
     * Filter, which countries to fetch.
     */
    where: countriesWhereUniqueInput
  }

  /**
   * countries findFirst
   */
  export type countriesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the countries
     */
    select?: countriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the countries
     */
    omit?: countriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: countriesInclude<ExtArgs> | null
    /**
     * Filter, which countries to fetch.
     */
    where?: countriesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of countries to fetch.
     */
    orderBy?: countriesOrderByWithRelationInput | countriesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for countries.
     */
    cursor?: countriesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` countries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` countries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of countries.
     */
    distinct?: CountriesScalarFieldEnum | CountriesScalarFieldEnum[]
  }

  /**
   * countries findFirstOrThrow
   */
  export type countriesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the countries
     */
    select?: countriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the countries
     */
    omit?: countriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: countriesInclude<ExtArgs> | null
    /**
     * Filter, which countries to fetch.
     */
    where?: countriesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of countries to fetch.
     */
    orderBy?: countriesOrderByWithRelationInput | countriesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for countries.
     */
    cursor?: countriesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` countries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` countries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of countries.
     */
    distinct?: CountriesScalarFieldEnum | CountriesScalarFieldEnum[]
  }

  /**
   * countries findMany
   */
  export type countriesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the countries
     */
    select?: countriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the countries
     */
    omit?: countriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: countriesInclude<ExtArgs> | null
    /**
     * Filter, which countries to fetch.
     */
    where?: countriesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of countries to fetch.
     */
    orderBy?: countriesOrderByWithRelationInput | countriesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing countries.
     */
    cursor?: countriesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` countries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` countries.
     */
    skip?: number
    distinct?: CountriesScalarFieldEnum | CountriesScalarFieldEnum[]
  }

  /**
   * countries create
   */
  export type countriesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the countries
     */
    select?: countriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the countries
     */
    omit?: countriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: countriesInclude<ExtArgs> | null
    /**
     * The data needed to create a countries.
     */
    data: XOR<countriesCreateInput, countriesUncheckedCreateInput>
  }

  /**
   * countries createMany
   */
  export type countriesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many countries.
     */
    data: countriesCreateManyInput | countriesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * countries createManyAndReturn
   */
  export type countriesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the countries
     */
    select?: countriesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the countries
     */
    omit?: countriesOmit<ExtArgs> | null
    /**
     * The data used to create many countries.
     */
    data: countriesCreateManyInput | countriesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * countries update
   */
  export type countriesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the countries
     */
    select?: countriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the countries
     */
    omit?: countriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: countriesInclude<ExtArgs> | null
    /**
     * The data needed to update a countries.
     */
    data: XOR<countriesUpdateInput, countriesUncheckedUpdateInput>
    /**
     * Choose, which countries to update.
     */
    where: countriesWhereUniqueInput
  }

  /**
   * countries updateMany
   */
  export type countriesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update countries.
     */
    data: XOR<countriesUpdateManyMutationInput, countriesUncheckedUpdateManyInput>
    /**
     * Filter which countries to update
     */
    where?: countriesWhereInput
    /**
     * Limit how many countries to update.
     */
    limit?: number
  }

  /**
   * countries updateManyAndReturn
   */
  export type countriesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the countries
     */
    select?: countriesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the countries
     */
    omit?: countriesOmit<ExtArgs> | null
    /**
     * The data used to update countries.
     */
    data: XOR<countriesUpdateManyMutationInput, countriesUncheckedUpdateManyInput>
    /**
     * Filter which countries to update
     */
    where?: countriesWhereInput
    /**
     * Limit how many countries to update.
     */
    limit?: number
  }

  /**
   * countries upsert
   */
  export type countriesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the countries
     */
    select?: countriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the countries
     */
    omit?: countriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: countriesInclude<ExtArgs> | null
    /**
     * The filter to search for the countries to update in case it exists.
     */
    where: countriesWhereUniqueInput
    /**
     * In case the countries found by the `where` argument doesn't exist, create a new countries with this data.
     */
    create: XOR<countriesCreateInput, countriesUncheckedCreateInput>
    /**
     * In case the countries was found with the provided `where` argument, update it with this data.
     */
    update: XOR<countriesUpdateInput, countriesUncheckedUpdateInput>
  }

  /**
   * countries delete
   */
  export type countriesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the countries
     */
    select?: countriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the countries
     */
    omit?: countriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: countriesInclude<ExtArgs> | null
    /**
     * Filter which countries to delete.
     */
    where: countriesWhereUniqueInput
  }

  /**
   * countries deleteMany
   */
  export type countriesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which countries to delete
     */
    where?: countriesWhereInput
    /**
     * Limit how many countries to delete.
     */
    limit?: number
  }

  /**
   * countries.districts
   */
  export type countries$districtsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the districts
     */
    select?: districtsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the districts
     */
    omit?: districtsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: districtsInclude<ExtArgs> | null
    where?: districtsWhereInput
    orderBy?: districtsOrderByWithRelationInput | districtsOrderByWithRelationInput[]
    cursor?: districtsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DistrictsScalarFieldEnum | DistrictsScalarFieldEnum[]
  }

  /**
   * countries.regions
   */
  export type countries$regionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the regions
     */
    select?: regionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the regions
     */
    omit?: regionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: regionsInclude<ExtArgs> | null
    where?: regionsWhereInput
    orderBy?: regionsOrderByWithRelationInput | regionsOrderByWithRelationInput[]
    cursor?: regionsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RegionsScalarFieldEnum | RegionsScalarFieldEnum[]
  }

  /**
   * countries.wards
   */
  export type countries$wardsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wards
     */
    select?: wardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the wards
     */
    omit?: wardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: wardsInclude<ExtArgs> | null
    where?: wardsWhereInput
    orderBy?: wardsOrderByWithRelationInput | wardsOrderByWithRelationInput[]
    cursor?: wardsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WardsScalarFieldEnum | WardsScalarFieldEnum[]
  }

  /**
   * countries without action
   */
  export type countriesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the countries
     */
    select?: countriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the countries
     */
    omit?: countriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: countriesInclude<ExtArgs> | null
  }


  /**
   * Model districts
   */

  export type AggregateDistricts = {
    _count: DistrictsCountAggregateOutputType | null
    _avg: DistrictsAvgAggregateOutputType | null
    _sum: DistrictsSumAggregateOutputType | null
    _min: DistrictsMinAggregateOutputType | null
    _max: DistrictsMaxAggregateOutputType | null
  }

  export type DistrictsAvgAggregateOutputType = {
    district_code: number | null
    general_locations_id: number | null
    region_id: number | null
    country_id: number | null
  }

  export type DistrictsSumAggregateOutputType = {
    district_code: number | null
    general_locations_id: number | null
    region_id: number | null
    country_id: number | null
  }

  export type DistrictsMinAggregateOutputType = {
    district_name: string | null
    district_code: number | null
    is_coastal_area: boolean | null
    coastal_area_type: string | null
    area_from_map: boolean | null
    general_locations_id: number | null
    region_id: number | null
    country_id: number | null
  }

  export type DistrictsMaxAggregateOutputType = {
    district_name: string | null
    district_code: number | null
    is_coastal_area: boolean | null
    coastal_area_type: string | null
    area_from_map: boolean | null
    general_locations_id: number | null
    region_id: number | null
    country_id: number | null
  }

  export type DistrictsCountAggregateOutputType = {
    district_name: number
    district_code: number
    is_coastal_area: number
    coastal_area_type: number
    area_from_map: number
    general_locations_id: number
    region_id: number
    country_id: number
    _all: number
  }


  export type DistrictsAvgAggregateInputType = {
    district_code?: true
    general_locations_id?: true
    region_id?: true
    country_id?: true
  }

  export type DistrictsSumAggregateInputType = {
    district_code?: true
    general_locations_id?: true
    region_id?: true
    country_id?: true
  }

  export type DistrictsMinAggregateInputType = {
    district_name?: true
    district_code?: true
    is_coastal_area?: true
    coastal_area_type?: true
    area_from_map?: true
    general_locations_id?: true
    region_id?: true
    country_id?: true
  }

  export type DistrictsMaxAggregateInputType = {
    district_name?: true
    district_code?: true
    is_coastal_area?: true
    coastal_area_type?: true
    area_from_map?: true
    general_locations_id?: true
    region_id?: true
    country_id?: true
  }

  export type DistrictsCountAggregateInputType = {
    district_name?: true
    district_code?: true
    is_coastal_area?: true
    coastal_area_type?: true
    area_from_map?: true
    general_locations_id?: true
    region_id?: true
    country_id?: true
    _all?: true
  }

  export type DistrictsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which districts to aggregate.
     */
    where?: districtsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of districts to fetch.
     */
    orderBy?: districtsOrderByWithRelationInput | districtsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: districtsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` districts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` districts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned districts
    **/
    _count?: true | DistrictsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DistrictsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DistrictsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DistrictsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DistrictsMaxAggregateInputType
  }

  export type GetDistrictsAggregateType<T extends DistrictsAggregateArgs> = {
        [P in keyof T & keyof AggregateDistricts]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDistricts[P]>
      : GetScalarType<T[P], AggregateDistricts[P]>
  }




  export type districtsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: districtsWhereInput
    orderBy?: districtsOrderByWithAggregationInput | districtsOrderByWithAggregationInput[]
    by: DistrictsScalarFieldEnum[] | DistrictsScalarFieldEnum
    having?: districtsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DistrictsCountAggregateInputType | true
    _avg?: DistrictsAvgAggregateInputType
    _sum?: DistrictsSumAggregateInputType
    _min?: DistrictsMinAggregateInputType
    _max?: DistrictsMaxAggregateInputType
  }

  export type DistrictsGroupByOutputType = {
    district_name: string | null
    district_code: number
    is_coastal_area: boolean | null
    coastal_area_type: string | null
    area_from_map: boolean | null
    general_locations_id: number | null
    region_id: number | null
    country_id: number | null
    _count: DistrictsCountAggregateOutputType | null
    _avg: DistrictsAvgAggregateOutputType | null
    _sum: DistrictsSumAggregateOutputType | null
    _min: DistrictsMinAggregateOutputType | null
    _max: DistrictsMaxAggregateOutputType | null
  }

  type GetDistrictsGroupByPayload<T extends districtsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DistrictsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DistrictsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DistrictsGroupByOutputType[P]>
            : GetScalarType<T[P], DistrictsGroupByOutputType[P]>
        }
      >
    >


  export type districtsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    district_name?: boolean
    district_code?: boolean
    is_coastal_area?: boolean
    coastal_area_type?: boolean
    area_from_map?: boolean
    general_locations_id?: boolean
    region_id?: boolean
    country_id?: boolean
    countries?: boolean | districts$countriesArgs<ExtArgs>
    general?: boolean | districts$generalArgs<ExtArgs>
    regions?: boolean | districts$regionsArgs<ExtArgs>
    wards?: boolean | districts$wardsArgs<ExtArgs>
    _count?: boolean | DistrictsCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["districts"]>

  export type districtsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    district_name?: boolean
    district_code?: boolean
    is_coastal_area?: boolean
    coastal_area_type?: boolean
    area_from_map?: boolean
    general_locations_id?: boolean
    region_id?: boolean
    country_id?: boolean
    countries?: boolean | districts$countriesArgs<ExtArgs>
    general?: boolean | districts$generalArgs<ExtArgs>
    regions?: boolean | districts$regionsArgs<ExtArgs>
  }, ExtArgs["result"]["districts"]>

  export type districtsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    district_name?: boolean
    district_code?: boolean
    is_coastal_area?: boolean
    coastal_area_type?: boolean
    area_from_map?: boolean
    general_locations_id?: boolean
    region_id?: boolean
    country_id?: boolean
    countries?: boolean | districts$countriesArgs<ExtArgs>
    general?: boolean | districts$generalArgs<ExtArgs>
    regions?: boolean | districts$regionsArgs<ExtArgs>
  }, ExtArgs["result"]["districts"]>

  export type districtsSelectScalar = {
    district_name?: boolean
    district_code?: boolean
    is_coastal_area?: boolean
    coastal_area_type?: boolean
    area_from_map?: boolean
    general_locations_id?: boolean
    region_id?: boolean
    country_id?: boolean
  }

  export type districtsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"district_name" | "district_code" | "is_coastal_area" | "coastal_area_type" | "area_from_map" | "general_locations_id" | "region_id" | "country_id", ExtArgs["result"]["districts"]>
  export type districtsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    countries?: boolean | districts$countriesArgs<ExtArgs>
    general?: boolean | districts$generalArgs<ExtArgs>
    regions?: boolean | districts$regionsArgs<ExtArgs>
    wards?: boolean | districts$wardsArgs<ExtArgs>
    _count?: boolean | DistrictsCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type districtsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    countries?: boolean | districts$countriesArgs<ExtArgs>
    general?: boolean | districts$generalArgs<ExtArgs>
    regions?: boolean | districts$regionsArgs<ExtArgs>
  }
  export type districtsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    countries?: boolean | districts$countriesArgs<ExtArgs>
    general?: boolean | districts$generalArgs<ExtArgs>
    regions?: boolean | districts$regionsArgs<ExtArgs>
  }

  export type $districtsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "districts"
    objects: {
      countries: Prisma.$countriesPayload<ExtArgs> | null
      general: Prisma.$generalPayload<ExtArgs> | null
      regions: Prisma.$regionsPayload<ExtArgs> | null
      wards: Prisma.$wardsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      district_name: string | null
      district_code: number
      is_coastal_area: boolean | null
      coastal_area_type: string | null
      area_from_map: boolean | null
      general_locations_id: number | null
      region_id: number | null
      country_id: number | null
    }, ExtArgs["result"]["districts"]>
    composites: {}
  }

  type districtsGetPayload<S extends boolean | null | undefined | districtsDefaultArgs> = $Result.GetResult<Prisma.$districtsPayload, S>

  type districtsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<districtsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DistrictsCountAggregateInputType | true
    }

  export interface districtsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['districts'], meta: { name: 'districts' } }
    /**
     * Find zero or one Districts that matches the filter.
     * @param {districtsFindUniqueArgs} args - Arguments to find a Districts
     * @example
     * // Get one Districts
     * const districts = await prisma.districts.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends districtsFindUniqueArgs>(args: SelectSubset<T, districtsFindUniqueArgs<ExtArgs>>): Prisma__districtsClient<$Result.GetResult<Prisma.$districtsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Districts that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {districtsFindUniqueOrThrowArgs} args - Arguments to find a Districts
     * @example
     * // Get one Districts
     * const districts = await prisma.districts.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends districtsFindUniqueOrThrowArgs>(args: SelectSubset<T, districtsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__districtsClient<$Result.GetResult<Prisma.$districtsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Districts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {districtsFindFirstArgs} args - Arguments to find a Districts
     * @example
     * // Get one Districts
     * const districts = await prisma.districts.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends districtsFindFirstArgs>(args?: SelectSubset<T, districtsFindFirstArgs<ExtArgs>>): Prisma__districtsClient<$Result.GetResult<Prisma.$districtsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Districts that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {districtsFindFirstOrThrowArgs} args - Arguments to find a Districts
     * @example
     * // Get one Districts
     * const districts = await prisma.districts.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends districtsFindFirstOrThrowArgs>(args?: SelectSubset<T, districtsFindFirstOrThrowArgs<ExtArgs>>): Prisma__districtsClient<$Result.GetResult<Prisma.$districtsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Districts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {districtsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Districts
     * const districts = await prisma.districts.findMany()
     * 
     * // Get first 10 Districts
     * const districts = await prisma.districts.findMany({ take: 10 })
     * 
     * // Only select the `district_name`
     * const districtsWithDistrict_nameOnly = await prisma.districts.findMany({ select: { district_name: true } })
     * 
     */
    findMany<T extends districtsFindManyArgs>(args?: SelectSubset<T, districtsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$districtsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Districts.
     * @param {districtsCreateArgs} args - Arguments to create a Districts.
     * @example
     * // Create one Districts
     * const Districts = await prisma.districts.create({
     *   data: {
     *     // ... data to create a Districts
     *   }
     * })
     * 
     */
    create<T extends districtsCreateArgs>(args: SelectSubset<T, districtsCreateArgs<ExtArgs>>): Prisma__districtsClient<$Result.GetResult<Prisma.$districtsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Districts.
     * @param {districtsCreateManyArgs} args - Arguments to create many Districts.
     * @example
     * // Create many Districts
     * const districts = await prisma.districts.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends districtsCreateManyArgs>(args?: SelectSubset<T, districtsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Districts and returns the data saved in the database.
     * @param {districtsCreateManyAndReturnArgs} args - Arguments to create many Districts.
     * @example
     * // Create many Districts
     * const districts = await prisma.districts.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Districts and only return the `district_name`
     * const districtsWithDistrict_nameOnly = await prisma.districts.createManyAndReturn({
     *   select: { district_name: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends districtsCreateManyAndReturnArgs>(args?: SelectSubset<T, districtsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$districtsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Districts.
     * @param {districtsDeleteArgs} args - Arguments to delete one Districts.
     * @example
     * // Delete one Districts
     * const Districts = await prisma.districts.delete({
     *   where: {
     *     // ... filter to delete one Districts
     *   }
     * })
     * 
     */
    delete<T extends districtsDeleteArgs>(args: SelectSubset<T, districtsDeleteArgs<ExtArgs>>): Prisma__districtsClient<$Result.GetResult<Prisma.$districtsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Districts.
     * @param {districtsUpdateArgs} args - Arguments to update one Districts.
     * @example
     * // Update one Districts
     * const districts = await prisma.districts.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends districtsUpdateArgs>(args: SelectSubset<T, districtsUpdateArgs<ExtArgs>>): Prisma__districtsClient<$Result.GetResult<Prisma.$districtsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Districts.
     * @param {districtsDeleteManyArgs} args - Arguments to filter Districts to delete.
     * @example
     * // Delete a few Districts
     * const { count } = await prisma.districts.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends districtsDeleteManyArgs>(args?: SelectSubset<T, districtsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Districts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {districtsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Districts
     * const districts = await prisma.districts.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends districtsUpdateManyArgs>(args: SelectSubset<T, districtsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Districts and returns the data updated in the database.
     * @param {districtsUpdateManyAndReturnArgs} args - Arguments to update many Districts.
     * @example
     * // Update many Districts
     * const districts = await prisma.districts.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Districts and only return the `district_name`
     * const districtsWithDistrict_nameOnly = await prisma.districts.updateManyAndReturn({
     *   select: { district_name: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends districtsUpdateManyAndReturnArgs>(args: SelectSubset<T, districtsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$districtsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Districts.
     * @param {districtsUpsertArgs} args - Arguments to update or create a Districts.
     * @example
     * // Update or create a Districts
     * const districts = await prisma.districts.upsert({
     *   create: {
     *     // ... data to create a Districts
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Districts we want to update
     *   }
     * })
     */
    upsert<T extends districtsUpsertArgs>(args: SelectSubset<T, districtsUpsertArgs<ExtArgs>>): Prisma__districtsClient<$Result.GetResult<Prisma.$districtsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Districts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {districtsCountArgs} args - Arguments to filter Districts to count.
     * @example
     * // Count the number of Districts
     * const count = await prisma.districts.count({
     *   where: {
     *     // ... the filter for the Districts we want to count
     *   }
     * })
    **/
    count<T extends districtsCountArgs>(
      args?: Subset<T, districtsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DistrictsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Districts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DistrictsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DistrictsAggregateArgs>(args: Subset<T, DistrictsAggregateArgs>): Prisma.PrismaPromise<GetDistrictsAggregateType<T>>

    /**
     * Group by Districts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {districtsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends districtsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: districtsGroupByArgs['orderBy'] }
        : { orderBy?: districtsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, districtsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDistrictsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the districts model
   */
  readonly fields: districtsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for districts.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__districtsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    countries<T extends districts$countriesArgs<ExtArgs> = {}>(args?: Subset<T, districts$countriesArgs<ExtArgs>>): Prisma__countriesClient<$Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    general<T extends districts$generalArgs<ExtArgs> = {}>(args?: Subset<T, districts$generalArgs<ExtArgs>>): Prisma__generalClient<$Result.GetResult<Prisma.$generalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    regions<T extends districts$regionsArgs<ExtArgs> = {}>(args?: Subset<T, districts$regionsArgs<ExtArgs>>): Prisma__regionsClient<$Result.GetResult<Prisma.$regionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    wards<T extends districts$wardsArgs<ExtArgs> = {}>(args?: Subset<T, districts$wardsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$wardsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the districts model
   */
  interface districtsFieldRefs {
    readonly district_name: FieldRef<"districts", 'String'>
    readonly district_code: FieldRef<"districts", 'Int'>
    readonly is_coastal_area: FieldRef<"districts", 'Boolean'>
    readonly coastal_area_type: FieldRef<"districts", 'String'>
    readonly area_from_map: FieldRef<"districts", 'Boolean'>
    readonly general_locations_id: FieldRef<"districts", 'Int'>
    readonly region_id: FieldRef<"districts", 'Int'>
    readonly country_id: FieldRef<"districts", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * districts findUnique
   */
  export type districtsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the districts
     */
    select?: districtsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the districts
     */
    omit?: districtsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: districtsInclude<ExtArgs> | null
    /**
     * Filter, which districts to fetch.
     */
    where: districtsWhereUniqueInput
  }

  /**
   * districts findUniqueOrThrow
   */
  export type districtsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the districts
     */
    select?: districtsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the districts
     */
    omit?: districtsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: districtsInclude<ExtArgs> | null
    /**
     * Filter, which districts to fetch.
     */
    where: districtsWhereUniqueInput
  }

  /**
   * districts findFirst
   */
  export type districtsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the districts
     */
    select?: districtsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the districts
     */
    omit?: districtsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: districtsInclude<ExtArgs> | null
    /**
     * Filter, which districts to fetch.
     */
    where?: districtsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of districts to fetch.
     */
    orderBy?: districtsOrderByWithRelationInput | districtsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for districts.
     */
    cursor?: districtsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` districts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` districts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of districts.
     */
    distinct?: DistrictsScalarFieldEnum | DistrictsScalarFieldEnum[]
  }

  /**
   * districts findFirstOrThrow
   */
  export type districtsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the districts
     */
    select?: districtsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the districts
     */
    omit?: districtsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: districtsInclude<ExtArgs> | null
    /**
     * Filter, which districts to fetch.
     */
    where?: districtsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of districts to fetch.
     */
    orderBy?: districtsOrderByWithRelationInput | districtsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for districts.
     */
    cursor?: districtsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` districts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` districts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of districts.
     */
    distinct?: DistrictsScalarFieldEnum | DistrictsScalarFieldEnum[]
  }

  /**
   * districts findMany
   */
  export type districtsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the districts
     */
    select?: districtsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the districts
     */
    omit?: districtsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: districtsInclude<ExtArgs> | null
    /**
     * Filter, which districts to fetch.
     */
    where?: districtsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of districts to fetch.
     */
    orderBy?: districtsOrderByWithRelationInput | districtsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing districts.
     */
    cursor?: districtsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` districts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` districts.
     */
    skip?: number
    distinct?: DistrictsScalarFieldEnum | DistrictsScalarFieldEnum[]
  }

  /**
   * districts create
   */
  export type districtsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the districts
     */
    select?: districtsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the districts
     */
    omit?: districtsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: districtsInclude<ExtArgs> | null
    /**
     * The data needed to create a districts.
     */
    data: XOR<districtsCreateInput, districtsUncheckedCreateInput>
  }

  /**
   * districts createMany
   */
  export type districtsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many districts.
     */
    data: districtsCreateManyInput | districtsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * districts createManyAndReturn
   */
  export type districtsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the districts
     */
    select?: districtsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the districts
     */
    omit?: districtsOmit<ExtArgs> | null
    /**
     * The data used to create many districts.
     */
    data: districtsCreateManyInput | districtsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: districtsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * districts update
   */
  export type districtsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the districts
     */
    select?: districtsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the districts
     */
    omit?: districtsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: districtsInclude<ExtArgs> | null
    /**
     * The data needed to update a districts.
     */
    data: XOR<districtsUpdateInput, districtsUncheckedUpdateInput>
    /**
     * Choose, which districts to update.
     */
    where: districtsWhereUniqueInput
  }

  /**
   * districts updateMany
   */
  export type districtsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update districts.
     */
    data: XOR<districtsUpdateManyMutationInput, districtsUncheckedUpdateManyInput>
    /**
     * Filter which districts to update
     */
    where?: districtsWhereInput
    /**
     * Limit how many districts to update.
     */
    limit?: number
  }

  /**
   * districts updateManyAndReturn
   */
  export type districtsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the districts
     */
    select?: districtsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the districts
     */
    omit?: districtsOmit<ExtArgs> | null
    /**
     * The data used to update districts.
     */
    data: XOR<districtsUpdateManyMutationInput, districtsUncheckedUpdateManyInput>
    /**
     * Filter which districts to update
     */
    where?: districtsWhereInput
    /**
     * Limit how many districts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: districtsIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * districts upsert
   */
  export type districtsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the districts
     */
    select?: districtsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the districts
     */
    omit?: districtsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: districtsInclude<ExtArgs> | null
    /**
     * The filter to search for the districts to update in case it exists.
     */
    where: districtsWhereUniqueInput
    /**
     * In case the districts found by the `where` argument doesn't exist, create a new districts with this data.
     */
    create: XOR<districtsCreateInput, districtsUncheckedCreateInput>
    /**
     * In case the districts was found with the provided `where` argument, update it with this data.
     */
    update: XOR<districtsUpdateInput, districtsUncheckedUpdateInput>
  }

  /**
   * districts delete
   */
  export type districtsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the districts
     */
    select?: districtsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the districts
     */
    omit?: districtsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: districtsInclude<ExtArgs> | null
    /**
     * Filter which districts to delete.
     */
    where: districtsWhereUniqueInput
  }

  /**
   * districts deleteMany
   */
  export type districtsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which districts to delete
     */
    where?: districtsWhereInput
    /**
     * Limit how many districts to delete.
     */
    limit?: number
  }

  /**
   * districts.countries
   */
  export type districts$countriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the countries
     */
    select?: countriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the countries
     */
    omit?: countriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: countriesInclude<ExtArgs> | null
    where?: countriesWhereInput
  }

  /**
   * districts.general
   */
  export type districts$generalArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the general
     */
    select?: generalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the general
     */
    omit?: generalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: generalInclude<ExtArgs> | null
    where?: generalWhereInput
  }

  /**
   * districts.regions
   */
  export type districts$regionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the regions
     */
    select?: regionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the regions
     */
    omit?: regionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: regionsInclude<ExtArgs> | null
    where?: regionsWhereInput
  }

  /**
   * districts.wards
   */
  export type districts$wardsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wards
     */
    select?: wardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the wards
     */
    omit?: wardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: wardsInclude<ExtArgs> | null
    where?: wardsWhereInput
    orderBy?: wardsOrderByWithRelationInput | wardsOrderByWithRelationInput[]
    cursor?: wardsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WardsScalarFieldEnum | WardsScalarFieldEnum[]
  }

  /**
   * districts without action
   */
  export type districtsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the districts
     */
    select?: districtsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the districts
     */
    omit?: districtsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: districtsInclude<ExtArgs> | null
  }


  /**
   * Model general
   */

  export type AggregateGeneral = {
    _count: GeneralCountAggregateOutputType | null
    _avg: GeneralAvgAggregateOutputType | null
    _sum: GeneralSumAggregateOutputType | null
    _min: GeneralMinAggregateOutputType | null
    _max: GeneralMaxAggregateOutputType | null
  }

  export type GeneralAvgAggregateOutputType = {
    id: number | null
    country_id: number | null
    regioncode: number | null
    districtcode: number | null
    wardcode: number | null
  }

  export type GeneralSumAggregateOutputType = {
    id: number | null
    country_id: number | null
    regioncode: number | null
    districtcode: number | null
    wardcode: number | null
  }

  export type GeneralMinAggregateOutputType = {
    id: number | null
    country_id: number | null
    region: string | null
    regioncode: number | null
    district: string | null
    districtcode: number | null
    ward: string | null
    wardcode: number | null
    street: string | null
  }

  export type GeneralMaxAggregateOutputType = {
    id: number | null
    country_id: number | null
    region: string | null
    regioncode: number | null
    district: string | null
    districtcode: number | null
    ward: string | null
    wardcode: number | null
    street: string | null
  }

  export type GeneralCountAggregateOutputType = {
    id: number
    country_id: number
    region: number
    regioncode: number
    district: number
    districtcode: number
    ward: number
    wardcode: number
    street: number
    _all: number
  }


  export type GeneralAvgAggregateInputType = {
    id?: true
    country_id?: true
    regioncode?: true
    districtcode?: true
    wardcode?: true
  }

  export type GeneralSumAggregateInputType = {
    id?: true
    country_id?: true
    regioncode?: true
    districtcode?: true
    wardcode?: true
  }

  export type GeneralMinAggregateInputType = {
    id?: true
    country_id?: true
    region?: true
    regioncode?: true
    district?: true
    districtcode?: true
    ward?: true
    wardcode?: true
    street?: true
  }

  export type GeneralMaxAggregateInputType = {
    id?: true
    country_id?: true
    region?: true
    regioncode?: true
    district?: true
    districtcode?: true
    ward?: true
    wardcode?: true
    street?: true
  }

  export type GeneralCountAggregateInputType = {
    id?: true
    country_id?: true
    region?: true
    regioncode?: true
    district?: true
    districtcode?: true
    ward?: true
    wardcode?: true
    street?: true
    _all?: true
  }

  export type GeneralAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which general to aggregate.
     */
    where?: generalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of generals to fetch.
     */
    orderBy?: generalOrderByWithRelationInput | generalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: generalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` generals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` generals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned generals
    **/
    _count?: true | GeneralCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: GeneralAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: GeneralSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GeneralMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GeneralMaxAggregateInputType
  }

  export type GetGeneralAggregateType<T extends GeneralAggregateArgs> = {
        [P in keyof T & keyof AggregateGeneral]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGeneral[P]>
      : GetScalarType<T[P], AggregateGeneral[P]>
  }




  export type generalGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: generalWhereInput
    orderBy?: generalOrderByWithAggregationInput | generalOrderByWithAggregationInput[]
    by: GeneralScalarFieldEnum[] | GeneralScalarFieldEnum
    having?: generalScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GeneralCountAggregateInputType | true
    _avg?: GeneralAvgAggregateInputType
    _sum?: GeneralSumAggregateInputType
    _min?: GeneralMinAggregateInputType
    _max?: GeneralMaxAggregateInputType
  }

  export type GeneralGroupByOutputType = {
    id: number
    country_id: number | null
    region: string
    regioncode: number
    district: string
    districtcode: number
    ward: string
    wardcode: number
    street: string | null
    _count: GeneralCountAggregateOutputType | null
    _avg: GeneralAvgAggregateOutputType | null
    _sum: GeneralSumAggregateOutputType | null
    _min: GeneralMinAggregateOutputType | null
    _max: GeneralMaxAggregateOutputType | null
  }

  type GetGeneralGroupByPayload<T extends generalGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GeneralGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GeneralGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GeneralGroupByOutputType[P]>
            : GetScalarType<T[P], GeneralGroupByOutputType[P]>
        }
      >
    >


  export type generalSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    country_id?: boolean
    region?: boolean
    regioncode?: boolean
    district?: boolean
    districtcode?: boolean
    ward?: boolean
    wardcode?: boolean
    street?: boolean
    districts?: boolean | general$districtsArgs<ExtArgs>
    places?: boolean | general$placesArgs<ExtArgs>
    regions?: boolean | general$regionsArgs<ExtArgs>
    wards?: boolean | general$wardsArgs<ExtArgs>
    _count?: boolean | GeneralCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["general"]>

  export type generalSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    country_id?: boolean
    region?: boolean
    regioncode?: boolean
    district?: boolean
    districtcode?: boolean
    ward?: boolean
    wardcode?: boolean
    street?: boolean
  }, ExtArgs["result"]["general"]>

  export type generalSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    country_id?: boolean
    region?: boolean
    regioncode?: boolean
    district?: boolean
    districtcode?: boolean
    ward?: boolean
    wardcode?: boolean
    street?: boolean
  }, ExtArgs["result"]["general"]>

  export type generalSelectScalar = {
    id?: boolean
    country_id?: boolean
    region?: boolean
    regioncode?: boolean
    district?: boolean
    districtcode?: boolean
    ward?: boolean
    wardcode?: boolean
    street?: boolean
  }

  export type generalOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "country_id" | "region" | "regioncode" | "district" | "districtcode" | "ward" | "wardcode" | "street", ExtArgs["result"]["general"]>
  export type generalInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    districts?: boolean | general$districtsArgs<ExtArgs>
    places?: boolean | general$placesArgs<ExtArgs>
    regions?: boolean | general$regionsArgs<ExtArgs>
    wards?: boolean | general$wardsArgs<ExtArgs>
    _count?: boolean | GeneralCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type generalIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type generalIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $generalPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "general"
    objects: {
      districts: Prisma.$districtsPayload<ExtArgs>[]
      places: Prisma.$placesPayload<ExtArgs>[]
      regions: Prisma.$regionsPayload<ExtArgs>[]
      wards: Prisma.$wardsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      country_id: number | null
      region: string
      regioncode: number
      district: string
      districtcode: number
      ward: string
      wardcode: number
      street: string | null
    }, ExtArgs["result"]["general"]>
    composites: {}
  }

  type generalGetPayload<S extends boolean | null | undefined | generalDefaultArgs> = $Result.GetResult<Prisma.$generalPayload, S>

  type generalCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<generalFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GeneralCountAggregateInputType | true
    }

  export interface generalDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['general'], meta: { name: 'general' } }
    /**
     * Find zero or one General that matches the filter.
     * @param {generalFindUniqueArgs} args - Arguments to find a General
     * @example
     * // Get one General
     * const general = await prisma.general.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends generalFindUniqueArgs>(args: SelectSubset<T, generalFindUniqueArgs<ExtArgs>>): Prisma__generalClient<$Result.GetResult<Prisma.$generalPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one General that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {generalFindUniqueOrThrowArgs} args - Arguments to find a General
     * @example
     * // Get one General
     * const general = await prisma.general.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends generalFindUniqueOrThrowArgs>(args: SelectSubset<T, generalFindUniqueOrThrowArgs<ExtArgs>>): Prisma__generalClient<$Result.GetResult<Prisma.$generalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first General that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {generalFindFirstArgs} args - Arguments to find a General
     * @example
     * // Get one General
     * const general = await prisma.general.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends generalFindFirstArgs>(args?: SelectSubset<T, generalFindFirstArgs<ExtArgs>>): Prisma__generalClient<$Result.GetResult<Prisma.$generalPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first General that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {generalFindFirstOrThrowArgs} args - Arguments to find a General
     * @example
     * // Get one General
     * const general = await prisma.general.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends generalFindFirstOrThrowArgs>(args?: SelectSubset<T, generalFindFirstOrThrowArgs<ExtArgs>>): Prisma__generalClient<$Result.GetResult<Prisma.$generalPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Generals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {generalFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Generals
     * const generals = await prisma.general.findMany()
     * 
     * // Get first 10 Generals
     * const generals = await prisma.general.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const generalWithIdOnly = await prisma.general.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends generalFindManyArgs>(args?: SelectSubset<T, generalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$generalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a General.
     * @param {generalCreateArgs} args - Arguments to create a General.
     * @example
     * // Create one General
     * const General = await prisma.general.create({
     *   data: {
     *     // ... data to create a General
     *   }
     * })
     * 
     */
    create<T extends generalCreateArgs>(args: SelectSubset<T, generalCreateArgs<ExtArgs>>): Prisma__generalClient<$Result.GetResult<Prisma.$generalPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Generals.
     * @param {generalCreateManyArgs} args - Arguments to create many Generals.
     * @example
     * // Create many Generals
     * const general = await prisma.general.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends generalCreateManyArgs>(args?: SelectSubset<T, generalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Generals and returns the data saved in the database.
     * @param {generalCreateManyAndReturnArgs} args - Arguments to create many Generals.
     * @example
     * // Create many Generals
     * const general = await prisma.general.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Generals and only return the `id`
     * const generalWithIdOnly = await prisma.general.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends generalCreateManyAndReturnArgs>(args?: SelectSubset<T, generalCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$generalPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a General.
     * @param {generalDeleteArgs} args - Arguments to delete one General.
     * @example
     * // Delete one General
     * const General = await prisma.general.delete({
     *   where: {
     *     // ... filter to delete one General
     *   }
     * })
     * 
     */
    delete<T extends generalDeleteArgs>(args: SelectSubset<T, generalDeleteArgs<ExtArgs>>): Prisma__generalClient<$Result.GetResult<Prisma.$generalPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one General.
     * @param {generalUpdateArgs} args - Arguments to update one General.
     * @example
     * // Update one General
     * const general = await prisma.general.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends generalUpdateArgs>(args: SelectSubset<T, generalUpdateArgs<ExtArgs>>): Prisma__generalClient<$Result.GetResult<Prisma.$generalPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Generals.
     * @param {generalDeleteManyArgs} args - Arguments to filter Generals to delete.
     * @example
     * // Delete a few Generals
     * const { count } = await prisma.general.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends generalDeleteManyArgs>(args?: SelectSubset<T, generalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Generals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {generalUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Generals
     * const general = await prisma.general.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends generalUpdateManyArgs>(args: SelectSubset<T, generalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Generals and returns the data updated in the database.
     * @param {generalUpdateManyAndReturnArgs} args - Arguments to update many Generals.
     * @example
     * // Update many Generals
     * const general = await prisma.general.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Generals and only return the `id`
     * const generalWithIdOnly = await prisma.general.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends generalUpdateManyAndReturnArgs>(args: SelectSubset<T, generalUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$generalPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one General.
     * @param {generalUpsertArgs} args - Arguments to update or create a General.
     * @example
     * // Update or create a General
     * const general = await prisma.general.upsert({
     *   create: {
     *     // ... data to create a General
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the General we want to update
     *   }
     * })
     */
    upsert<T extends generalUpsertArgs>(args: SelectSubset<T, generalUpsertArgs<ExtArgs>>): Prisma__generalClient<$Result.GetResult<Prisma.$generalPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Generals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {generalCountArgs} args - Arguments to filter Generals to count.
     * @example
     * // Count the number of Generals
     * const count = await prisma.general.count({
     *   where: {
     *     // ... the filter for the Generals we want to count
     *   }
     * })
    **/
    count<T extends generalCountArgs>(
      args?: Subset<T, generalCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GeneralCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a General.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GeneralAggregateArgs>(args: Subset<T, GeneralAggregateArgs>): Prisma.PrismaPromise<GetGeneralAggregateType<T>>

    /**
     * Group by General.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {generalGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends generalGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: generalGroupByArgs['orderBy'] }
        : { orderBy?: generalGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, generalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGeneralGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the general model
   */
  readonly fields: generalFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for general.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__generalClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    districts<T extends general$districtsArgs<ExtArgs> = {}>(args?: Subset<T, general$districtsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$districtsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    places<T extends general$placesArgs<ExtArgs> = {}>(args?: Subset<T, general$placesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$placesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    regions<T extends general$regionsArgs<ExtArgs> = {}>(args?: Subset<T, general$regionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$regionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    wards<T extends general$wardsArgs<ExtArgs> = {}>(args?: Subset<T, general$wardsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$wardsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the general model
   */
  interface generalFieldRefs {
    readonly id: FieldRef<"general", 'Int'>
    readonly country_id: FieldRef<"general", 'Int'>
    readonly region: FieldRef<"general", 'String'>
    readonly regioncode: FieldRef<"general", 'Int'>
    readonly district: FieldRef<"general", 'String'>
    readonly districtcode: FieldRef<"general", 'Int'>
    readonly ward: FieldRef<"general", 'String'>
    readonly wardcode: FieldRef<"general", 'Int'>
    readonly street: FieldRef<"general", 'String'>
  }
    

  // Custom InputTypes
  /**
   * general findUnique
   */
  export type generalFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the general
     */
    select?: generalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the general
     */
    omit?: generalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: generalInclude<ExtArgs> | null
    /**
     * Filter, which general to fetch.
     */
    where: generalWhereUniqueInput
  }

  /**
   * general findUniqueOrThrow
   */
  export type generalFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the general
     */
    select?: generalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the general
     */
    omit?: generalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: generalInclude<ExtArgs> | null
    /**
     * Filter, which general to fetch.
     */
    where: generalWhereUniqueInput
  }

  /**
   * general findFirst
   */
  export type generalFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the general
     */
    select?: generalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the general
     */
    omit?: generalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: generalInclude<ExtArgs> | null
    /**
     * Filter, which general to fetch.
     */
    where?: generalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of generals to fetch.
     */
    orderBy?: generalOrderByWithRelationInput | generalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for generals.
     */
    cursor?: generalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` generals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` generals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of generals.
     */
    distinct?: GeneralScalarFieldEnum | GeneralScalarFieldEnum[]
  }

  /**
   * general findFirstOrThrow
   */
  export type generalFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the general
     */
    select?: generalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the general
     */
    omit?: generalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: generalInclude<ExtArgs> | null
    /**
     * Filter, which general to fetch.
     */
    where?: generalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of generals to fetch.
     */
    orderBy?: generalOrderByWithRelationInput | generalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for generals.
     */
    cursor?: generalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` generals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` generals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of generals.
     */
    distinct?: GeneralScalarFieldEnum | GeneralScalarFieldEnum[]
  }

  /**
   * general findMany
   */
  export type generalFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the general
     */
    select?: generalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the general
     */
    omit?: generalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: generalInclude<ExtArgs> | null
    /**
     * Filter, which generals to fetch.
     */
    where?: generalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of generals to fetch.
     */
    orderBy?: generalOrderByWithRelationInput | generalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing generals.
     */
    cursor?: generalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` generals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` generals.
     */
    skip?: number
    distinct?: GeneralScalarFieldEnum | GeneralScalarFieldEnum[]
  }

  /**
   * general create
   */
  export type generalCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the general
     */
    select?: generalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the general
     */
    omit?: generalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: generalInclude<ExtArgs> | null
    /**
     * The data needed to create a general.
     */
    data: XOR<generalCreateInput, generalUncheckedCreateInput>
  }

  /**
   * general createMany
   */
  export type generalCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many generals.
     */
    data: generalCreateManyInput | generalCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * general createManyAndReturn
   */
  export type generalCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the general
     */
    select?: generalSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the general
     */
    omit?: generalOmit<ExtArgs> | null
    /**
     * The data used to create many generals.
     */
    data: generalCreateManyInput | generalCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * general update
   */
  export type generalUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the general
     */
    select?: generalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the general
     */
    omit?: generalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: generalInclude<ExtArgs> | null
    /**
     * The data needed to update a general.
     */
    data: XOR<generalUpdateInput, generalUncheckedUpdateInput>
    /**
     * Choose, which general to update.
     */
    where: generalWhereUniqueInput
  }

  /**
   * general updateMany
   */
  export type generalUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update generals.
     */
    data: XOR<generalUpdateManyMutationInput, generalUncheckedUpdateManyInput>
    /**
     * Filter which generals to update
     */
    where?: generalWhereInput
    /**
     * Limit how many generals to update.
     */
    limit?: number
  }

  /**
   * general updateManyAndReturn
   */
  export type generalUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the general
     */
    select?: generalSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the general
     */
    omit?: generalOmit<ExtArgs> | null
    /**
     * The data used to update generals.
     */
    data: XOR<generalUpdateManyMutationInput, generalUncheckedUpdateManyInput>
    /**
     * Filter which generals to update
     */
    where?: generalWhereInput
    /**
     * Limit how many generals to update.
     */
    limit?: number
  }

  /**
   * general upsert
   */
  export type generalUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the general
     */
    select?: generalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the general
     */
    omit?: generalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: generalInclude<ExtArgs> | null
    /**
     * The filter to search for the general to update in case it exists.
     */
    where: generalWhereUniqueInput
    /**
     * In case the general found by the `where` argument doesn't exist, create a new general with this data.
     */
    create: XOR<generalCreateInput, generalUncheckedCreateInput>
    /**
     * In case the general was found with the provided `where` argument, update it with this data.
     */
    update: XOR<generalUpdateInput, generalUncheckedUpdateInput>
  }

  /**
   * general delete
   */
  export type generalDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the general
     */
    select?: generalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the general
     */
    omit?: generalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: generalInclude<ExtArgs> | null
    /**
     * Filter which general to delete.
     */
    where: generalWhereUniqueInput
  }

  /**
   * general deleteMany
   */
  export type generalDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which generals to delete
     */
    where?: generalWhereInput
    /**
     * Limit how many generals to delete.
     */
    limit?: number
  }

  /**
   * general.districts
   */
  export type general$districtsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the districts
     */
    select?: districtsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the districts
     */
    omit?: districtsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: districtsInclude<ExtArgs> | null
    where?: districtsWhereInput
    orderBy?: districtsOrderByWithRelationInput | districtsOrderByWithRelationInput[]
    cursor?: districtsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DistrictsScalarFieldEnum | DistrictsScalarFieldEnum[]
  }

  /**
   * general.places
   */
  export type general$placesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the places
     */
    select?: placesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the places
     */
    omit?: placesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: placesInclude<ExtArgs> | null
    where?: placesWhereInput
    orderBy?: placesOrderByWithRelationInput | placesOrderByWithRelationInput[]
    cursor?: placesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PlacesScalarFieldEnum | PlacesScalarFieldEnum[]
  }

  /**
   * general.regions
   */
  export type general$regionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the regions
     */
    select?: regionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the regions
     */
    omit?: regionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: regionsInclude<ExtArgs> | null
    where?: regionsWhereInput
    orderBy?: regionsOrderByWithRelationInput | regionsOrderByWithRelationInput[]
    cursor?: regionsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RegionsScalarFieldEnum | RegionsScalarFieldEnum[]
  }

  /**
   * general.wards
   */
  export type general$wardsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wards
     */
    select?: wardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the wards
     */
    omit?: wardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: wardsInclude<ExtArgs> | null
    where?: wardsWhereInput
    orderBy?: wardsOrderByWithRelationInput | wardsOrderByWithRelationInput[]
    cursor?: wardsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WardsScalarFieldEnum | WardsScalarFieldEnum[]
  }

  /**
   * general without action
   */
  export type generalDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the general
     */
    select?: generalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the general
     */
    omit?: generalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: generalInclude<ExtArgs> | null
  }


  /**
   * Model places
   */

  export type AggregatePlaces = {
    _count: PlacesCountAggregateOutputType | null
    _avg: PlacesAvgAggregateOutputType | null
    _sum: PlacesSumAggregateOutputType | null
    _min: PlacesMinAggregateOutputType | null
    _max: PlacesMaxAggregateOutputType | null
  }

  export type PlacesAvgAggregateOutputType = {
    id: number | null
    ward_id: number | null
    district_id: number | null
    region_id: number | null
    country_id: number | null
    general_locations_id: number | null
  }

  export type PlacesSumAggregateOutputType = {
    id: number | null
    ward_id: number | null
    district_id: number | null
    region_id: number | null
    country_id: number | null
    general_locations_id: number | null
  }

  export type PlacesMinAggregateOutputType = {
    id: number | null
    place_name: string | null
    is_coastal_area: boolean | null
    coastal_area_type: string | null
    area_from_map: boolean | null
    ward_id: number | null
    district_id: number | null
    region_id: number | null
    country_id: number | null
    general_locations_id: number | null
  }

  export type PlacesMaxAggregateOutputType = {
    id: number | null
    place_name: string | null
    is_coastal_area: boolean | null
    coastal_area_type: string | null
    area_from_map: boolean | null
    ward_id: number | null
    district_id: number | null
    region_id: number | null
    country_id: number | null
    general_locations_id: number | null
  }

  export type PlacesCountAggregateOutputType = {
    id: number
    place_name: number
    is_coastal_area: number
    coastal_area_type: number
    area_from_map: number
    ward_id: number
    district_id: number
    region_id: number
    country_id: number
    general_locations_id: number
    _all: number
  }


  export type PlacesAvgAggregateInputType = {
    id?: true
    ward_id?: true
    district_id?: true
    region_id?: true
    country_id?: true
    general_locations_id?: true
  }

  export type PlacesSumAggregateInputType = {
    id?: true
    ward_id?: true
    district_id?: true
    region_id?: true
    country_id?: true
    general_locations_id?: true
  }

  export type PlacesMinAggregateInputType = {
    id?: true
    place_name?: true
    is_coastal_area?: true
    coastal_area_type?: true
    area_from_map?: true
    ward_id?: true
    district_id?: true
    region_id?: true
    country_id?: true
    general_locations_id?: true
  }

  export type PlacesMaxAggregateInputType = {
    id?: true
    place_name?: true
    is_coastal_area?: true
    coastal_area_type?: true
    area_from_map?: true
    ward_id?: true
    district_id?: true
    region_id?: true
    country_id?: true
    general_locations_id?: true
  }

  export type PlacesCountAggregateInputType = {
    id?: true
    place_name?: true
    is_coastal_area?: true
    coastal_area_type?: true
    area_from_map?: true
    ward_id?: true
    district_id?: true
    region_id?: true
    country_id?: true
    general_locations_id?: true
    _all?: true
  }

  export type PlacesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which places to aggregate.
     */
    where?: placesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of places to fetch.
     */
    orderBy?: placesOrderByWithRelationInput | placesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: placesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` places from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` places.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned places
    **/
    _count?: true | PlacesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PlacesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PlacesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PlacesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PlacesMaxAggregateInputType
  }

  export type GetPlacesAggregateType<T extends PlacesAggregateArgs> = {
        [P in keyof T & keyof AggregatePlaces]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePlaces[P]>
      : GetScalarType<T[P], AggregatePlaces[P]>
  }




  export type placesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: placesWhereInput
    orderBy?: placesOrderByWithAggregationInput | placesOrderByWithAggregationInput[]
    by: PlacesScalarFieldEnum[] | PlacesScalarFieldEnum
    having?: placesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PlacesCountAggregateInputType | true
    _avg?: PlacesAvgAggregateInputType
    _sum?: PlacesSumAggregateInputType
    _min?: PlacesMinAggregateInputType
    _max?: PlacesMaxAggregateInputType
  }

  export type PlacesGroupByOutputType = {
    id: number
    place_name: string | null
    is_coastal_area: boolean | null
    coastal_area_type: string | null
    area_from_map: boolean | null
    ward_id: number | null
    district_id: number | null
    region_id: number | null
    country_id: number | null
    general_locations_id: number | null
    _count: PlacesCountAggregateOutputType | null
    _avg: PlacesAvgAggregateOutputType | null
    _sum: PlacesSumAggregateOutputType | null
    _min: PlacesMinAggregateOutputType | null
    _max: PlacesMaxAggregateOutputType | null
  }

  type GetPlacesGroupByPayload<T extends placesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PlacesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PlacesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PlacesGroupByOutputType[P]>
            : GetScalarType<T[P], PlacesGroupByOutputType[P]>
        }
      >
    >


  export type placesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    place_name?: boolean
    is_coastal_area?: boolean
    coastal_area_type?: boolean
    area_from_map?: boolean
    ward_id?: boolean
    district_id?: boolean
    region_id?: boolean
    country_id?: boolean
    general_locations_id?: boolean
    general?: boolean | places$generalArgs<ExtArgs>
  }, ExtArgs["result"]["places"]>

  export type placesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    place_name?: boolean
    is_coastal_area?: boolean
    coastal_area_type?: boolean
    area_from_map?: boolean
    ward_id?: boolean
    district_id?: boolean
    region_id?: boolean
    country_id?: boolean
    general_locations_id?: boolean
    general?: boolean | places$generalArgs<ExtArgs>
  }, ExtArgs["result"]["places"]>

  export type placesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    place_name?: boolean
    is_coastal_area?: boolean
    coastal_area_type?: boolean
    area_from_map?: boolean
    ward_id?: boolean
    district_id?: boolean
    region_id?: boolean
    country_id?: boolean
    general_locations_id?: boolean
    general?: boolean | places$generalArgs<ExtArgs>
  }, ExtArgs["result"]["places"]>

  export type placesSelectScalar = {
    id?: boolean
    place_name?: boolean
    is_coastal_area?: boolean
    coastal_area_type?: boolean
    area_from_map?: boolean
    ward_id?: boolean
    district_id?: boolean
    region_id?: boolean
    country_id?: boolean
    general_locations_id?: boolean
  }

  export type placesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "place_name" | "is_coastal_area" | "coastal_area_type" | "area_from_map" | "ward_id" | "district_id" | "region_id" | "country_id" | "general_locations_id", ExtArgs["result"]["places"]>
  export type placesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    general?: boolean | places$generalArgs<ExtArgs>
  }
  export type placesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    general?: boolean | places$generalArgs<ExtArgs>
  }
  export type placesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    general?: boolean | places$generalArgs<ExtArgs>
  }

  export type $placesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "places"
    objects: {
      general: Prisma.$generalPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      place_name: string | null
      is_coastal_area: boolean | null
      coastal_area_type: string | null
      area_from_map: boolean | null
      ward_id: number | null
      district_id: number | null
      region_id: number | null
      country_id: number | null
      general_locations_id: number | null
    }, ExtArgs["result"]["places"]>
    composites: {}
  }

  type placesGetPayload<S extends boolean | null | undefined | placesDefaultArgs> = $Result.GetResult<Prisma.$placesPayload, S>

  type placesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<placesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PlacesCountAggregateInputType | true
    }

  export interface placesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['places'], meta: { name: 'places' } }
    /**
     * Find zero or one Places that matches the filter.
     * @param {placesFindUniqueArgs} args - Arguments to find a Places
     * @example
     * // Get one Places
     * const places = await prisma.places.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends placesFindUniqueArgs>(args: SelectSubset<T, placesFindUniqueArgs<ExtArgs>>): Prisma__placesClient<$Result.GetResult<Prisma.$placesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Places that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {placesFindUniqueOrThrowArgs} args - Arguments to find a Places
     * @example
     * // Get one Places
     * const places = await prisma.places.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends placesFindUniqueOrThrowArgs>(args: SelectSubset<T, placesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__placesClient<$Result.GetResult<Prisma.$placesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Places that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {placesFindFirstArgs} args - Arguments to find a Places
     * @example
     * // Get one Places
     * const places = await prisma.places.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends placesFindFirstArgs>(args?: SelectSubset<T, placesFindFirstArgs<ExtArgs>>): Prisma__placesClient<$Result.GetResult<Prisma.$placesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Places that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {placesFindFirstOrThrowArgs} args - Arguments to find a Places
     * @example
     * // Get one Places
     * const places = await prisma.places.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends placesFindFirstOrThrowArgs>(args?: SelectSubset<T, placesFindFirstOrThrowArgs<ExtArgs>>): Prisma__placesClient<$Result.GetResult<Prisma.$placesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Places that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {placesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Places
     * const places = await prisma.places.findMany()
     * 
     * // Get first 10 Places
     * const places = await prisma.places.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const placesWithIdOnly = await prisma.places.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends placesFindManyArgs>(args?: SelectSubset<T, placesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$placesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Places.
     * @param {placesCreateArgs} args - Arguments to create a Places.
     * @example
     * // Create one Places
     * const Places = await prisma.places.create({
     *   data: {
     *     // ... data to create a Places
     *   }
     * })
     * 
     */
    create<T extends placesCreateArgs>(args: SelectSubset<T, placesCreateArgs<ExtArgs>>): Prisma__placesClient<$Result.GetResult<Prisma.$placesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Places.
     * @param {placesCreateManyArgs} args - Arguments to create many Places.
     * @example
     * // Create many Places
     * const places = await prisma.places.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends placesCreateManyArgs>(args?: SelectSubset<T, placesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Places and returns the data saved in the database.
     * @param {placesCreateManyAndReturnArgs} args - Arguments to create many Places.
     * @example
     * // Create many Places
     * const places = await prisma.places.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Places and only return the `id`
     * const placesWithIdOnly = await prisma.places.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends placesCreateManyAndReturnArgs>(args?: SelectSubset<T, placesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$placesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Places.
     * @param {placesDeleteArgs} args - Arguments to delete one Places.
     * @example
     * // Delete one Places
     * const Places = await prisma.places.delete({
     *   where: {
     *     // ... filter to delete one Places
     *   }
     * })
     * 
     */
    delete<T extends placesDeleteArgs>(args: SelectSubset<T, placesDeleteArgs<ExtArgs>>): Prisma__placesClient<$Result.GetResult<Prisma.$placesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Places.
     * @param {placesUpdateArgs} args - Arguments to update one Places.
     * @example
     * // Update one Places
     * const places = await prisma.places.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends placesUpdateArgs>(args: SelectSubset<T, placesUpdateArgs<ExtArgs>>): Prisma__placesClient<$Result.GetResult<Prisma.$placesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Places.
     * @param {placesDeleteManyArgs} args - Arguments to filter Places to delete.
     * @example
     * // Delete a few Places
     * const { count } = await prisma.places.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends placesDeleteManyArgs>(args?: SelectSubset<T, placesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Places.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {placesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Places
     * const places = await prisma.places.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends placesUpdateManyArgs>(args: SelectSubset<T, placesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Places and returns the data updated in the database.
     * @param {placesUpdateManyAndReturnArgs} args - Arguments to update many Places.
     * @example
     * // Update many Places
     * const places = await prisma.places.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Places and only return the `id`
     * const placesWithIdOnly = await prisma.places.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends placesUpdateManyAndReturnArgs>(args: SelectSubset<T, placesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$placesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Places.
     * @param {placesUpsertArgs} args - Arguments to update or create a Places.
     * @example
     * // Update or create a Places
     * const places = await prisma.places.upsert({
     *   create: {
     *     // ... data to create a Places
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Places we want to update
     *   }
     * })
     */
    upsert<T extends placesUpsertArgs>(args: SelectSubset<T, placesUpsertArgs<ExtArgs>>): Prisma__placesClient<$Result.GetResult<Prisma.$placesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Places.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {placesCountArgs} args - Arguments to filter Places to count.
     * @example
     * // Count the number of Places
     * const count = await prisma.places.count({
     *   where: {
     *     // ... the filter for the Places we want to count
     *   }
     * })
    **/
    count<T extends placesCountArgs>(
      args?: Subset<T, placesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PlacesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Places.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlacesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PlacesAggregateArgs>(args: Subset<T, PlacesAggregateArgs>): Prisma.PrismaPromise<GetPlacesAggregateType<T>>

    /**
     * Group by Places.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {placesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends placesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: placesGroupByArgs['orderBy'] }
        : { orderBy?: placesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, placesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlacesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the places model
   */
  readonly fields: placesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for places.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__placesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    general<T extends places$generalArgs<ExtArgs> = {}>(args?: Subset<T, places$generalArgs<ExtArgs>>): Prisma__generalClient<$Result.GetResult<Prisma.$generalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the places model
   */
  interface placesFieldRefs {
    readonly id: FieldRef<"places", 'Int'>
    readonly place_name: FieldRef<"places", 'String'>
    readonly is_coastal_area: FieldRef<"places", 'Boolean'>
    readonly coastal_area_type: FieldRef<"places", 'String'>
    readonly area_from_map: FieldRef<"places", 'Boolean'>
    readonly ward_id: FieldRef<"places", 'Int'>
    readonly district_id: FieldRef<"places", 'Int'>
    readonly region_id: FieldRef<"places", 'Int'>
    readonly country_id: FieldRef<"places", 'Int'>
    readonly general_locations_id: FieldRef<"places", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * places findUnique
   */
  export type placesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the places
     */
    select?: placesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the places
     */
    omit?: placesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: placesInclude<ExtArgs> | null
    /**
     * Filter, which places to fetch.
     */
    where: placesWhereUniqueInput
  }

  /**
   * places findUniqueOrThrow
   */
  export type placesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the places
     */
    select?: placesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the places
     */
    omit?: placesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: placesInclude<ExtArgs> | null
    /**
     * Filter, which places to fetch.
     */
    where: placesWhereUniqueInput
  }

  /**
   * places findFirst
   */
  export type placesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the places
     */
    select?: placesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the places
     */
    omit?: placesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: placesInclude<ExtArgs> | null
    /**
     * Filter, which places to fetch.
     */
    where?: placesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of places to fetch.
     */
    orderBy?: placesOrderByWithRelationInput | placesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for places.
     */
    cursor?: placesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` places from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` places.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of places.
     */
    distinct?: PlacesScalarFieldEnum | PlacesScalarFieldEnum[]
  }

  /**
   * places findFirstOrThrow
   */
  export type placesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the places
     */
    select?: placesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the places
     */
    omit?: placesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: placesInclude<ExtArgs> | null
    /**
     * Filter, which places to fetch.
     */
    where?: placesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of places to fetch.
     */
    orderBy?: placesOrderByWithRelationInput | placesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for places.
     */
    cursor?: placesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` places from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` places.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of places.
     */
    distinct?: PlacesScalarFieldEnum | PlacesScalarFieldEnum[]
  }

  /**
   * places findMany
   */
  export type placesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the places
     */
    select?: placesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the places
     */
    omit?: placesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: placesInclude<ExtArgs> | null
    /**
     * Filter, which places to fetch.
     */
    where?: placesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of places to fetch.
     */
    orderBy?: placesOrderByWithRelationInput | placesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing places.
     */
    cursor?: placesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` places from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` places.
     */
    skip?: number
    distinct?: PlacesScalarFieldEnum | PlacesScalarFieldEnum[]
  }

  /**
   * places create
   */
  export type placesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the places
     */
    select?: placesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the places
     */
    omit?: placesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: placesInclude<ExtArgs> | null
    /**
     * The data needed to create a places.
     */
    data?: XOR<placesCreateInput, placesUncheckedCreateInput>
  }

  /**
   * places createMany
   */
  export type placesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many places.
     */
    data: placesCreateManyInput | placesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * places createManyAndReturn
   */
  export type placesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the places
     */
    select?: placesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the places
     */
    omit?: placesOmit<ExtArgs> | null
    /**
     * The data used to create many places.
     */
    data: placesCreateManyInput | placesCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: placesIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * places update
   */
  export type placesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the places
     */
    select?: placesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the places
     */
    omit?: placesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: placesInclude<ExtArgs> | null
    /**
     * The data needed to update a places.
     */
    data: XOR<placesUpdateInput, placesUncheckedUpdateInput>
    /**
     * Choose, which places to update.
     */
    where: placesWhereUniqueInput
  }

  /**
   * places updateMany
   */
  export type placesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update places.
     */
    data: XOR<placesUpdateManyMutationInput, placesUncheckedUpdateManyInput>
    /**
     * Filter which places to update
     */
    where?: placesWhereInput
    /**
     * Limit how many places to update.
     */
    limit?: number
  }

  /**
   * places updateManyAndReturn
   */
  export type placesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the places
     */
    select?: placesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the places
     */
    omit?: placesOmit<ExtArgs> | null
    /**
     * The data used to update places.
     */
    data: XOR<placesUpdateManyMutationInput, placesUncheckedUpdateManyInput>
    /**
     * Filter which places to update
     */
    where?: placesWhereInput
    /**
     * Limit how many places to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: placesIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * places upsert
   */
  export type placesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the places
     */
    select?: placesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the places
     */
    omit?: placesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: placesInclude<ExtArgs> | null
    /**
     * The filter to search for the places to update in case it exists.
     */
    where: placesWhereUniqueInput
    /**
     * In case the places found by the `where` argument doesn't exist, create a new places with this data.
     */
    create: XOR<placesCreateInput, placesUncheckedCreateInput>
    /**
     * In case the places was found with the provided `where` argument, update it with this data.
     */
    update: XOR<placesUpdateInput, placesUncheckedUpdateInput>
  }

  /**
   * places delete
   */
  export type placesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the places
     */
    select?: placesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the places
     */
    omit?: placesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: placesInclude<ExtArgs> | null
    /**
     * Filter which places to delete.
     */
    where: placesWhereUniqueInput
  }

  /**
   * places deleteMany
   */
  export type placesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which places to delete
     */
    where?: placesWhereInput
    /**
     * Limit how many places to delete.
     */
    limit?: number
  }

  /**
   * places.general
   */
  export type places$generalArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the general
     */
    select?: generalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the general
     */
    omit?: generalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: generalInclude<ExtArgs> | null
    where?: generalWhereInput
  }

  /**
   * places without action
   */
  export type placesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the places
     */
    select?: placesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the places
     */
    omit?: placesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: placesInclude<ExtArgs> | null
  }


  /**
   * Model regions
   */

  export type AggregateRegions = {
    _count: RegionsCountAggregateOutputType | null
    _avg: RegionsAvgAggregateOutputType | null
    _sum: RegionsSumAggregateOutputType | null
    _min: RegionsMinAggregateOutputType | null
    _max: RegionsMaxAggregateOutputType | null
  }

  export type RegionsAvgAggregateOutputType = {
    region_code: number | null
    general_locations_id: number | null
    country_id: number | null
  }

  export type RegionsSumAggregateOutputType = {
    region_code: number | null
    general_locations_id: number | null
    country_id: number | null
  }

  export type RegionsMinAggregateOutputType = {
    region_name: string | null
    region_code: number | null
    is_coastal_area: boolean | null
    area_from_map: boolean | null
    coastal_area_type: string | null
    general_locations_id: number | null
    country_id: number | null
  }

  export type RegionsMaxAggregateOutputType = {
    region_name: string | null
    region_code: number | null
    is_coastal_area: boolean | null
    area_from_map: boolean | null
    coastal_area_type: string | null
    general_locations_id: number | null
    country_id: number | null
  }

  export type RegionsCountAggregateOutputType = {
    region_name: number
    region_code: number
    is_coastal_area: number
    area_from_map: number
    coastal_area_type: number
    general_locations_id: number
    country_id: number
    _all: number
  }


  export type RegionsAvgAggregateInputType = {
    region_code?: true
    general_locations_id?: true
    country_id?: true
  }

  export type RegionsSumAggregateInputType = {
    region_code?: true
    general_locations_id?: true
    country_id?: true
  }

  export type RegionsMinAggregateInputType = {
    region_name?: true
    region_code?: true
    is_coastal_area?: true
    area_from_map?: true
    coastal_area_type?: true
    general_locations_id?: true
    country_id?: true
  }

  export type RegionsMaxAggregateInputType = {
    region_name?: true
    region_code?: true
    is_coastal_area?: true
    area_from_map?: true
    coastal_area_type?: true
    general_locations_id?: true
    country_id?: true
  }

  export type RegionsCountAggregateInputType = {
    region_name?: true
    region_code?: true
    is_coastal_area?: true
    area_from_map?: true
    coastal_area_type?: true
    general_locations_id?: true
    country_id?: true
    _all?: true
  }

  export type RegionsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which regions to aggregate.
     */
    where?: regionsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of regions to fetch.
     */
    orderBy?: regionsOrderByWithRelationInput | regionsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: regionsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` regions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` regions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned regions
    **/
    _count?: true | RegionsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RegionsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RegionsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RegionsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RegionsMaxAggregateInputType
  }

  export type GetRegionsAggregateType<T extends RegionsAggregateArgs> = {
        [P in keyof T & keyof AggregateRegions]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRegions[P]>
      : GetScalarType<T[P], AggregateRegions[P]>
  }




  export type regionsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: regionsWhereInput
    orderBy?: regionsOrderByWithAggregationInput | regionsOrderByWithAggregationInput[]
    by: RegionsScalarFieldEnum[] | RegionsScalarFieldEnum
    having?: regionsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RegionsCountAggregateInputType | true
    _avg?: RegionsAvgAggregateInputType
    _sum?: RegionsSumAggregateInputType
    _min?: RegionsMinAggregateInputType
    _max?: RegionsMaxAggregateInputType
  }

  export type RegionsGroupByOutputType = {
    region_name: string | null
    region_code: number
    is_coastal_area: boolean | null
    area_from_map: boolean | null
    coastal_area_type: string | null
    general_locations_id: number | null
    country_id: number | null
    _count: RegionsCountAggregateOutputType | null
    _avg: RegionsAvgAggregateOutputType | null
    _sum: RegionsSumAggregateOutputType | null
    _min: RegionsMinAggregateOutputType | null
    _max: RegionsMaxAggregateOutputType | null
  }

  type GetRegionsGroupByPayload<T extends regionsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RegionsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RegionsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RegionsGroupByOutputType[P]>
            : GetScalarType<T[P], RegionsGroupByOutputType[P]>
        }
      >
    >


  export type regionsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    region_name?: boolean
    region_code?: boolean
    is_coastal_area?: boolean
    area_from_map?: boolean
    coastal_area_type?: boolean
    general_locations_id?: boolean
    country_id?: boolean
    districts?: boolean | regions$districtsArgs<ExtArgs>
    countries?: boolean | regions$countriesArgs<ExtArgs>
    general?: boolean | regions$generalArgs<ExtArgs>
    wards?: boolean | regions$wardsArgs<ExtArgs>
    _count?: boolean | RegionsCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["regions"]>

  export type regionsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    region_name?: boolean
    region_code?: boolean
    is_coastal_area?: boolean
    area_from_map?: boolean
    coastal_area_type?: boolean
    general_locations_id?: boolean
    country_id?: boolean
    countries?: boolean | regions$countriesArgs<ExtArgs>
    general?: boolean | regions$generalArgs<ExtArgs>
  }, ExtArgs["result"]["regions"]>

  export type regionsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    region_name?: boolean
    region_code?: boolean
    is_coastal_area?: boolean
    area_from_map?: boolean
    coastal_area_type?: boolean
    general_locations_id?: boolean
    country_id?: boolean
    countries?: boolean | regions$countriesArgs<ExtArgs>
    general?: boolean | regions$generalArgs<ExtArgs>
  }, ExtArgs["result"]["regions"]>

  export type regionsSelectScalar = {
    region_name?: boolean
    region_code?: boolean
    is_coastal_area?: boolean
    area_from_map?: boolean
    coastal_area_type?: boolean
    general_locations_id?: boolean
    country_id?: boolean
  }

  export type regionsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"region_name" | "region_code" | "is_coastal_area" | "area_from_map" | "coastal_area_type" | "general_locations_id" | "country_id", ExtArgs["result"]["regions"]>
  export type regionsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    districts?: boolean | regions$districtsArgs<ExtArgs>
    countries?: boolean | regions$countriesArgs<ExtArgs>
    general?: boolean | regions$generalArgs<ExtArgs>
    wards?: boolean | regions$wardsArgs<ExtArgs>
    _count?: boolean | RegionsCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type regionsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    countries?: boolean | regions$countriesArgs<ExtArgs>
    general?: boolean | regions$generalArgs<ExtArgs>
  }
  export type regionsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    countries?: boolean | regions$countriesArgs<ExtArgs>
    general?: boolean | regions$generalArgs<ExtArgs>
  }

  export type $regionsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "regions"
    objects: {
      districts: Prisma.$districtsPayload<ExtArgs>[]
      countries: Prisma.$countriesPayload<ExtArgs> | null
      general: Prisma.$generalPayload<ExtArgs> | null
      wards: Prisma.$wardsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      region_name: string | null
      region_code: number
      is_coastal_area: boolean | null
      area_from_map: boolean | null
      coastal_area_type: string | null
      general_locations_id: number | null
      country_id: number | null
    }, ExtArgs["result"]["regions"]>
    composites: {}
  }

  type regionsGetPayload<S extends boolean | null | undefined | regionsDefaultArgs> = $Result.GetResult<Prisma.$regionsPayload, S>

  type regionsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<regionsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RegionsCountAggregateInputType | true
    }

  export interface regionsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['regions'], meta: { name: 'regions' } }
    /**
     * Find zero or one Regions that matches the filter.
     * @param {regionsFindUniqueArgs} args - Arguments to find a Regions
     * @example
     * // Get one Regions
     * const regions = await prisma.regions.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends regionsFindUniqueArgs>(args: SelectSubset<T, regionsFindUniqueArgs<ExtArgs>>): Prisma__regionsClient<$Result.GetResult<Prisma.$regionsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Regions that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {regionsFindUniqueOrThrowArgs} args - Arguments to find a Regions
     * @example
     * // Get one Regions
     * const regions = await prisma.regions.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends regionsFindUniqueOrThrowArgs>(args: SelectSubset<T, regionsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__regionsClient<$Result.GetResult<Prisma.$regionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Regions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {regionsFindFirstArgs} args - Arguments to find a Regions
     * @example
     * // Get one Regions
     * const regions = await prisma.regions.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends regionsFindFirstArgs>(args?: SelectSubset<T, regionsFindFirstArgs<ExtArgs>>): Prisma__regionsClient<$Result.GetResult<Prisma.$regionsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Regions that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {regionsFindFirstOrThrowArgs} args - Arguments to find a Regions
     * @example
     * // Get one Regions
     * const regions = await prisma.regions.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends regionsFindFirstOrThrowArgs>(args?: SelectSubset<T, regionsFindFirstOrThrowArgs<ExtArgs>>): Prisma__regionsClient<$Result.GetResult<Prisma.$regionsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Regions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {regionsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Regions
     * const regions = await prisma.regions.findMany()
     * 
     * // Get first 10 Regions
     * const regions = await prisma.regions.findMany({ take: 10 })
     * 
     * // Only select the `region_name`
     * const regionsWithRegion_nameOnly = await prisma.regions.findMany({ select: { region_name: true } })
     * 
     */
    findMany<T extends regionsFindManyArgs>(args?: SelectSubset<T, regionsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$regionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Regions.
     * @param {regionsCreateArgs} args - Arguments to create a Regions.
     * @example
     * // Create one Regions
     * const Regions = await prisma.regions.create({
     *   data: {
     *     // ... data to create a Regions
     *   }
     * })
     * 
     */
    create<T extends regionsCreateArgs>(args: SelectSubset<T, regionsCreateArgs<ExtArgs>>): Prisma__regionsClient<$Result.GetResult<Prisma.$regionsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Regions.
     * @param {regionsCreateManyArgs} args - Arguments to create many Regions.
     * @example
     * // Create many Regions
     * const regions = await prisma.regions.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends regionsCreateManyArgs>(args?: SelectSubset<T, regionsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Regions and returns the data saved in the database.
     * @param {regionsCreateManyAndReturnArgs} args - Arguments to create many Regions.
     * @example
     * // Create many Regions
     * const regions = await prisma.regions.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Regions and only return the `region_name`
     * const regionsWithRegion_nameOnly = await prisma.regions.createManyAndReturn({
     *   select: { region_name: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends regionsCreateManyAndReturnArgs>(args?: SelectSubset<T, regionsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$regionsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Regions.
     * @param {regionsDeleteArgs} args - Arguments to delete one Regions.
     * @example
     * // Delete one Regions
     * const Regions = await prisma.regions.delete({
     *   where: {
     *     // ... filter to delete one Regions
     *   }
     * })
     * 
     */
    delete<T extends regionsDeleteArgs>(args: SelectSubset<T, regionsDeleteArgs<ExtArgs>>): Prisma__regionsClient<$Result.GetResult<Prisma.$regionsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Regions.
     * @param {regionsUpdateArgs} args - Arguments to update one Regions.
     * @example
     * // Update one Regions
     * const regions = await prisma.regions.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends regionsUpdateArgs>(args: SelectSubset<T, regionsUpdateArgs<ExtArgs>>): Prisma__regionsClient<$Result.GetResult<Prisma.$regionsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Regions.
     * @param {regionsDeleteManyArgs} args - Arguments to filter Regions to delete.
     * @example
     * // Delete a few Regions
     * const { count } = await prisma.regions.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends regionsDeleteManyArgs>(args?: SelectSubset<T, regionsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Regions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {regionsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Regions
     * const regions = await prisma.regions.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends regionsUpdateManyArgs>(args: SelectSubset<T, regionsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Regions and returns the data updated in the database.
     * @param {regionsUpdateManyAndReturnArgs} args - Arguments to update many Regions.
     * @example
     * // Update many Regions
     * const regions = await prisma.regions.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Regions and only return the `region_name`
     * const regionsWithRegion_nameOnly = await prisma.regions.updateManyAndReturn({
     *   select: { region_name: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends regionsUpdateManyAndReturnArgs>(args: SelectSubset<T, regionsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$regionsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Regions.
     * @param {regionsUpsertArgs} args - Arguments to update or create a Regions.
     * @example
     * // Update or create a Regions
     * const regions = await prisma.regions.upsert({
     *   create: {
     *     // ... data to create a Regions
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Regions we want to update
     *   }
     * })
     */
    upsert<T extends regionsUpsertArgs>(args: SelectSubset<T, regionsUpsertArgs<ExtArgs>>): Prisma__regionsClient<$Result.GetResult<Prisma.$regionsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Regions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {regionsCountArgs} args - Arguments to filter Regions to count.
     * @example
     * // Count the number of Regions
     * const count = await prisma.regions.count({
     *   where: {
     *     // ... the filter for the Regions we want to count
     *   }
     * })
    **/
    count<T extends regionsCountArgs>(
      args?: Subset<T, regionsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RegionsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Regions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegionsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RegionsAggregateArgs>(args: Subset<T, RegionsAggregateArgs>): Prisma.PrismaPromise<GetRegionsAggregateType<T>>

    /**
     * Group by Regions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {regionsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends regionsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: regionsGroupByArgs['orderBy'] }
        : { orderBy?: regionsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, regionsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRegionsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the regions model
   */
  readonly fields: regionsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for regions.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__regionsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    districts<T extends regions$districtsArgs<ExtArgs> = {}>(args?: Subset<T, regions$districtsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$districtsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    countries<T extends regions$countriesArgs<ExtArgs> = {}>(args?: Subset<T, regions$countriesArgs<ExtArgs>>): Prisma__countriesClient<$Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    general<T extends regions$generalArgs<ExtArgs> = {}>(args?: Subset<T, regions$generalArgs<ExtArgs>>): Prisma__generalClient<$Result.GetResult<Prisma.$generalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    wards<T extends regions$wardsArgs<ExtArgs> = {}>(args?: Subset<T, regions$wardsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$wardsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the regions model
   */
  interface regionsFieldRefs {
    readonly region_name: FieldRef<"regions", 'String'>
    readonly region_code: FieldRef<"regions", 'Int'>
    readonly is_coastal_area: FieldRef<"regions", 'Boolean'>
    readonly area_from_map: FieldRef<"regions", 'Boolean'>
    readonly coastal_area_type: FieldRef<"regions", 'String'>
    readonly general_locations_id: FieldRef<"regions", 'Int'>
    readonly country_id: FieldRef<"regions", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * regions findUnique
   */
  export type regionsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the regions
     */
    select?: regionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the regions
     */
    omit?: regionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: regionsInclude<ExtArgs> | null
    /**
     * Filter, which regions to fetch.
     */
    where: regionsWhereUniqueInput
  }

  /**
   * regions findUniqueOrThrow
   */
  export type regionsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the regions
     */
    select?: regionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the regions
     */
    omit?: regionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: regionsInclude<ExtArgs> | null
    /**
     * Filter, which regions to fetch.
     */
    where: regionsWhereUniqueInput
  }

  /**
   * regions findFirst
   */
  export type regionsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the regions
     */
    select?: regionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the regions
     */
    omit?: regionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: regionsInclude<ExtArgs> | null
    /**
     * Filter, which regions to fetch.
     */
    where?: regionsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of regions to fetch.
     */
    orderBy?: regionsOrderByWithRelationInput | regionsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for regions.
     */
    cursor?: regionsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` regions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` regions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of regions.
     */
    distinct?: RegionsScalarFieldEnum | RegionsScalarFieldEnum[]
  }

  /**
   * regions findFirstOrThrow
   */
  export type regionsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the regions
     */
    select?: regionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the regions
     */
    omit?: regionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: regionsInclude<ExtArgs> | null
    /**
     * Filter, which regions to fetch.
     */
    where?: regionsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of regions to fetch.
     */
    orderBy?: regionsOrderByWithRelationInput | regionsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for regions.
     */
    cursor?: regionsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` regions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` regions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of regions.
     */
    distinct?: RegionsScalarFieldEnum | RegionsScalarFieldEnum[]
  }

  /**
   * regions findMany
   */
  export type regionsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the regions
     */
    select?: regionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the regions
     */
    omit?: regionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: regionsInclude<ExtArgs> | null
    /**
     * Filter, which regions to fetch.
     */
    where?: regionsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of regions to fetch.
     */
    orderBy?: regionsOrderByWithRelationInput | regionsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing regions.
     */
    cursor?: regionsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` regions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` regions.
     */
    skip?: number
    distinct?: RegionsScalarFieldEnum | RegionsScalarFieldEnum[]
  }

  /**
   * regions create
   */
  export type regionsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the regions
     */
    select?: regionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the regions
     */
    omit?: regionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: regionsInclude<ExtArgs> | null
    /**
     * The data needed to create a regions.
     */
    data: XOR<regionsCreateInput, regionsUncheckedCreateInput>
  }

  /**
   * regions createMany
   */
  export type regionsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many regions.
     */
    data: regionsCreateManyInput | regionsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * regions createManyAndReturn
   */
  export type regionsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the regions
     */
    select?: regionsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the regions
     */
    omit?: regionsOmit<ExtArgs> | null
    /**
     * The data used to create many regions.
     */
    data: regionsCreateManyInput | regionsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: regionsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * regions update
   */
  export type regionsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the regions
     */
    select?: regionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the regions
     */
    omit?: regionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: regionsInclude<ExtArgs> | null
    /**
     * The data needed to update a regions.
     */
    data: XOR<regionsUpdateInput, regionsUncheckedUpdateInput>
    /**
     * Choose, which regions to update.
     */
    where: regionsWhereUniqueInput
  }

  /**
   * regions updateMany
   */
  export type regionsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update regions.
     */
    data: XOR<regionsUpdateManyMutationInput, regionsUncheckedUpdateManyInput>
    /**
     * Filter which regions to update
     */
    where?: regionsWhereInput
    /**
     * Limit how many regions to update.
     */
    limit?: number
  }

  /**
   * regions updateManyAndReturn
   */
  export type regionsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the regions
     */
    select?: regionsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the regions
     */
    omit?: regionsOmit<ExtArgs> | null
    /**
     * The data used to update regions.
     */
    data: XOR<regionsUpdateManyMutationInput, regionsUncheckedUpdateManyInput>
    /**
     * Filter which regions to update
     */
    where?: regionsWhereInput
    /**
     * Limit how many regions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: regionsIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * regions upsert
   */
  export type regionsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the regions
     */
    select?: regionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the regions
     */
    omit?: regionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: regionsInclude<ExtArgs> | null
    /**
     * The filter to search for the regions to update in case it exists.
     */
    where: regionsWhereUniqueInput
    /**
     * In case the regions found by the `where` argument doesn't exist, create a new regions with this data.
     */
    create: XOR<regionsCreateInput, regionsUncheckedCreateInput>
    /**
     * In case the regions was found with the provided `where` argument, update it with this data.
     */
    update: XOR<regionsUpdateInput, regionsUncheckedUpdateInput>
  }

  /**
   * regions delete
   */
  export type regionsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the regions
     */
    select?: regionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the regions
     */
    omit?: regionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: regionsInclude<ExtArgs> | null
    /**
     * Filter which regions to delete.
     */
    where: regionsWhereUniqueInput
  }

  /**
   * regions deleteMany
   */
  export type regionsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which regions to delete
     */
    where?: regionsWhereInput
    /**
     * Limit how many regions to delete.
     */
    limit?: number
  }

  /**
   * regions.districts
   */
  export type regions$districtsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the districts
     */
    select?: districtsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the districts
     */
    omit?: districtsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: districtsInclude<ExtArgs> | null
    where?: districtsWhereInput
    orderBy?: districtsOrderByWithRelationInput | districtsOrderByWithRelationInput[]
    cursor?: districtsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DistrictsScalarFieldEnum | DistrictsScalarFieldEnum[]
  }

  /**
   * regions.countries
   */
  export type regions$countriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the countries
     */
    select?: countriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the countries
     */
    omit?: countriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: countriesInclude<ExtArgs> | null
    where?: countriesWhereInput
  }

  /**
   * regions.general
   */
  export type regions$generalArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the general
     */
    select?: generalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the general
     */
    omit?: generalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: generalInclude<ExtArgs> | null
    where?: generalWhereInput
  }

  /**
   * regions.wards
   */
  export type regions$wardsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wards
     */
    select?: wardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the wards
     */
    omit?: wardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: wardsInclude<ExtArgs> | null
    where?: wardsWhereInput
    orderBy?: wardsOrderByWithRelationInput | wardsOrderByWithRelationInput[]
    cursor?: wardsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WardsScalarFieldEnum | WardsScalarFieldEnum[]
  }

  /**
   * regions without action
   */
  export type regionsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the regions
     */
    select?: regionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the regions
     */
    omit?: regionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: regionsInclude<ExtArgs> | null
  }


  /**
   * Model spatial_ref_sys
   */

  export type AggregateSpatial_ref_sys = {
    _count: Spatial_ref_sysCountAggregateOutputType | null
    _avg: Spatial_ref_sysAvgAggregateOutputType | null
    _sum: Spatial_ref_sysSumAggregateOutputType | null
    _min: Spatial_ref_sysMinAggregateOutputType | null
    _max: Spatial_ref_sysMaxAggregateOutputType | null
  }

  export type Spatial_ref_sysAvgAggregateOutputType = {
    srid: number | null
    auth_srid: number | null
  }

  export type Spatial_ref_sysSumAggregateOutputType = {
    srid: number | null
    auth_srid: number | null
  }

  export type Spatial_ref_sysMinAggregateOutputType = {
    srid: number | null
    auth_name: string | null
    auth_srid: number | null
    srtext: string | null
    proj4text: string | null
  }

  export type Spatial_ref_sysMaxAggregateOutputType = {
    srid: number | null
    auth_name: string | null
    auth_srid: number | null
    srtext: string | null
    proj4text: string | null
  }

  export type Spatial_ref_sysCountAggregateOutputType = {
    srid: number
    auth_name: number
    auth_srid: number
    srtext: number
    proj4text: number
    _all: number
  }


  export type Spatial_ref_sysAvgAggregateInputType = {
    srid?: true
    auth_srid?: true
  }

  export type Spatial_ref_sysSumAggregateInputType = {
    srid?: true
    auth_srid?: true
  }

  export type Spatial_ref_sysMinAggregateInputType = {
    srid?: true
    auth_name?: true
    auth_srid?: true
    srtext?: true
    proj4text?: true
  }

  export type Spatial_ref_sysMaxAggregateInputType = {
    srid?: true
    auth_name?: true
    auth_srid?: true
    srtext?: true
    proj4text?: true
  }

  export type Spatial_ref_sysCountAggregateInputType = {
    srid?: true
    auth_name?: true
    auth_srid?: true
    srtext?: true
    proj4text?: true
    _all?: true
  }

  export type Spatial_ref_sysAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which spatial_ref_sys to aggregate.
     */
    where?: spatial_ref_sysWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of spatial_ref_sys to fetch.
     */
    orderBy?: spatial_ref_sysOrderByWithRelationInput | spatial_ref_sysOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: spatial_ref_sysWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` spatial_ref_sys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` spatial_ref_sys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned spatial_ref_sys
    **/
    _count?: true | Spatial_ref_sysCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Spatial_ref_sysAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Spatial_ref_sysSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Spatial_ref_sysMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Spatial_ref_sysMaxAggregateInputType
  }

  export type GetSpatial_ref_sysAggregateType<T extends Spatial_ref_sysAggregateArgs> = {
        [P in keyof T & keyof AggregateSpatial_ref_sys]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSpatial_ref_sys[P]>
      : GetScalarType<T[P], AggregateSpatial_ref_sys[P]>
  }




  export type spatial_ref_sysGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: spatial_ref_sysWhereInput
    orderBy?: spatial_ref_sysOrderByWithAggregationInput | spatial_ref_sysOrderByWithAggregationInput[]
    by: Spatial_ref_sysScalarFieldEnum[] | Spatial_ref_sysScalarFieldEnum
    having?: spatial_ref_sysScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Spatial_ref_sysCountAggregateInputType | true
    _avg?: Spatial_ref_sysAvgAggregateInputType
    _sum?: Spatial_ref_sysSumAggregateInputType
    _min?: Spatial_ref_sysMinAggregateInputType
    _max?: Spatial_ref_sysMaxAggregateInputType
  }

  export type Spatial_ref_sysGroupByOutputType = {
    srid: number
    auth_name: string | null
    auth_srid: number | null
    srtext: string | null
    proj4text: string | null
    _count: Spatial_ref_sysCountAggregateOutputType | null
    _avg: Spatial_ref_sysAvgAggregateOutputType | null
    _sum: Spatial_ref_sysSumAggregateOutputType | null
    _min: Spatial_ref_sysMinAggregateOutputType | null
    _max: Spatial_ref_sysMaxAggregateOutputType | null
  }

  type GetSpatial_ref_sysGroupByPayload<T extends spatial_ref_sysGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Spatial_ref_sysGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Spatial_ref_sysGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Spatial_ref_sysGroupByOutputType[P]>
            : GetScalarType<T[P], Spatial_ref_sysGroupByOutputType[P]>
        }
      >
    >


  export type spatial_ref_sysSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    srid?: boolean
    auth_name?: boolean
    auth_srid?: boolean
    srtext?: boolean
    proj4text?: boolean
  }, ExtArgs["result"]["spatial_ref_sys"]>

  export type spatial_ref_sysSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    srid?: boolean
    auth_name?: boolean
    auth_srid?: boolean
    srtext?: boolean
    proj4text?: boolean
  }, ExtArgs["result"]["spatial_ref_sys"]>

  export type spatial_ref_sysSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    srid?: boolean
    auth_name?: boolean
    auth_srid?: boolean
    srtext?: boolean
    proj4text?: boolean
  }, ExtArgs["result"]["spatial_ref_sys"]>

  export type spatial_ref_sysSelectScalar = {
    srid?: boolean
    auth_name?: boolean
    auth_srid?: boolean
    srtext?: boolean
    proj4text?: boolean
  }

  export type spatial_ref_sysOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"srid" | "auth_name" | "auth_srid" | "srtext" | "proj4text", ExtArgs["result"]["spatial_ref_sys"]>

  export type $spatial_ref_sysPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "spatial_ref_sys"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      srid: number
      auth_name: string | null
      auth_srid: number | null
      srtext: string | null
      proj4text: string | null
    }, ExtArgs["result"]["spatial_ref_sys"]>
    composites: {}
  }

  type spatial_ref_sysGetPayload<S extends boolean | null | undefined | spatial_ref_sysDefaultArgs> = $Result.GetResult<Prisma.$spatial_ref_sysPayload, S>

  type spatial_ref_sysCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<spatial_ref_sysFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Spatial_ref_sysCountAggregateInputType | true
    }

  export interface spatial_ref_sysDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['spatial_ref_sys'], meta: { name: 'spatial_ref_sys' } }
    /**
     * Find zero or one Spatial_ref_sys that matches the filter.
     * @param {spatial_ref_sysFindUniqueArgs} args - Arguments to find a Spatial_ref_sys
     * @example
     * // Get one Spatial_ref_sys
     * const spatial_ref_sys = await prisma.spatial_ref_sys.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends spatial_ref_sysFindUniqueArgs>(args: SelectSubset<T, spatial_ref_sysFindUniqueArgs<ExtArgs>>): Prisma__spatial_ref_sysClient<$Result.GetResult<Prisma.$spatial_ref_sysPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Spatial_ref_sys that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {spatial_ref_sysFindUniqueOrThrowArgs} args - Arguments to find a Spatial_ref_sys
     * @example
     * // Get one Spatial_ref_sys
     * const spatial_ref_sys = await prisma.spatial_ref_sys.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends spatial_ref_sysFindUniqueOrThrowArgs>(args: SelectSubset<T, spatial_ref_sysFindUniqueOrThrowArgs<ExtArgs>>): Prisma__spatial_ref_sysClient<$Result.GetResult<Prisma.$spatial_ref_sysPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Spatial_ref_sys that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spatial_ref_sysFindFirstArgs} args - Arguments to find a Spatial_ref_sys
     * @example
     * // Get one Spatial_ref_sys
     * const spatial_ref_sys = await prisma.spatial_ref_sys.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends spatial_ref_sysFindFirstArgs>(args?: SelectSubset<T, spatial_ref_sysFindFirstArgs<ExtArgs>>): Prisma__spatial_ref_sysClient<$Result.GetResult<Prisma.$spatial_ref_sysPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Spatial_ref_sys that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spatial_ref_sysFindFirstOrThrowArgs} args - Arguments to find a Spatial_ref_sys
     * @example
     * // Get one Spatial_ref_sys
     * const spatial_ref_sys = await prisma.spatial_ref_sys.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends spatial_ref_sysFindFirstOrThrowArgs>(args?: SelectSubset<T, spatial_ref_sysFindFirstOrThrowArgs<ExtArgs>>): Prisma__spatial_ref_sysClient<$Result.GetResult<Prisma.$spatial_ref_sysPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Spatial_ref_sys that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spatial_ref_sysFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Spatial_ref_sys
     * const spatial_ref_sys = await prisma.spatial_ref_sys.findMany()
     * 
     * // Get first 10 Spatial_ref_sys
     * const spatial_ref_sys = await prisma.spatial_ref_sys.findMany({ take: 10 })
     * 
     * // Only select the `srid`
     * const spatial_ref_sysWithSridOnly = await prisma.spatial_ref_sys.findMany({ select: { srid: true } })
     * 
     */
    findMany<T extends spatial_ref_sysFindManyArgs>(args?: SelectSubset<T, spatial_ref_sysFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$spatial_ref_sysPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Spatial_ref_sys.
     * @param {spatial_ref_sysCreateArgs} args - Arguments to create a Spatial_ref_sys.
     * @example
     * // Create one Spatial_ref_sys
     * const Spatial_ref_sys = await prisma.spatial_ref_sys.create({
     *   data: {
     *     // ... data to create a Spatial_ref_sys
     *   }
     * })
     * 
     */
    create<T extends spatial_ref_sysCreateArgs>(args: SelectSubset<T, spatial_ref_sysCreateArgs<ExtArgs>>): Prisma__spatial_ref_sysClient<$Result.GetResult<Prisma.$spatial_ref_sysPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Spatial_ref_sys.
     * @param {spatial_ref_sysCreateManyArgs} args - Arguments to create many Spatial_ref_sys.
     * @example
     * // Create many Spatial_ref_sys
     * const spatial_ref_sys = await prisma.spatial_ref_sys.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends spatial_ref_sysCreateManyArgs>(args?: SelectSubset<T, spatial_ref_sysCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Spatial_ref_sys and returns the data saved in the database.
     * @param {spatial_ref_sysCreateManyAndReturnArgs} args - Arguments to create many Spatial_ref_sys.
     * @example
     * // Create many Spatial_ref_sys
     * const spatial_ref_sys = await prisma.spatial_ref_sys.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Spatial_ref_sys and only return the `srid`
     * const spatial_ref_sysWithSridOnly = await prisma.spatial_ref_sys.createManyAndReturn({
     *   select: { srid: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends spatial_ref_sysCreateManyAndReturnArgs>(args?: SelectSubset<T, spatial_ref_sysCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$spatial_ref_sysPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Spatial_ref_sys.
     * @param {spatial_ref_sysDeleteArgs} args - Arguments to delete one Spatial_ref_sys.
     * @example
     * // Delete one Spatial_ref_sys
     * const Spatial_ref_sys = await prisma.spatial_ref_sys.delete({
     *   where: {
     *     // ... filter to delete one Spatial_ref_sys
     *   }
     * })
     * 
     */
    delete<T extends spatial_ref_sysDeleteArgs>(args: SelectSubset<T, spatial_ref_sysDeleteArgs<ExtArgs>>): Prisma__spatial_ref_sysClient<$Result.GetResult<Prisma.$spatial_ref_sysPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Spatial_ref_sys.
     * @param {spatial_ref_sysUpdateArgs} args - Arguments to update one Spatial_ref_sys.
     * @example
     * // Update one Spatial_ref_sys
     * const spatial_ref_sys = await prisma.spatial_ref_sys.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends spatial_ref_sysUpdateArgs>(args: SelectSubset<T, spatial_ref_sysUpdateArgs<ExtArgs>>): Prisma__spatial_ref_sysClient<$Result.GetResult<Prisma.$spatial_ref_sysPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Spatial_ref_sys.
     * @param {spatial_ref_sysDeleteManyArgs} args - Arguments to filter Spatial_ref_sys to delete.
     * @example
     * // Delete a few Spatial_ref_sys
     * const { count } = await prisma.spatial_ref_sys.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends spatial_ref_sysDeleteManyArgs>(args?: SelectSubset<T, spatial_ref_sysDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Spatial_ref_sys.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spatial_ref_sysUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Spatial_ref_sys
     * const spatial_ref_sys = await prisma.spatial_ref_sys.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends spatial_ref_sysUpdateManyArgs>(args: SelectSubset<T, spatial_ref_sysUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Spatial_ref_sys and returns the data updated in the database.
     * @param {spatial_ref_sysUpdateManyAndReturnArgs} args - Arguments to update many Spatial_ref_sys.
     * @example
     * // Update many Spatial_ref_sys
     * const spatial_ref_sys = await prisma.spatial_ref_sys.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Spatial_ref_sys and only return the `srid`
     * const spatial_ref_sysWithSridOnly = await prisma.spatial_ref_sys.updateManyAndReturn({
     *   select: { srid: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends spatial_ref_sysUpdateManyAndReturnArgs>(args: SelectSubset<T, spatial_ref_sysUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$spatial_ref_sysPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Spatial_ref_sys.
     * @param {spatial_ref_sysUpsertArgs} args - Arguments to update or create a Spatial_ref_sys.
     * @example
     * // Update or create a Spatial_ref_sys
     * const spatial_ref_sys = await prisma.spatial_ref_sys.upsert({
     *   create: {
     *     // ... data to create a Spatial_ref_sys
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Spatial_ref_sys we want to update
     *   }
     * })
     */
    upsert<T extends spatial_ref_sysUpsertArgs>(args: SelectSubset<T, spatial_ref_sysUpsertArgs<ExtArgs>>): Prisma__spatial_ref_sysClient<$Result.GetResult<Prisma.$spatial_ref_sysPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Spatial_ref_sys.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spatial_ref_sysCountArgs} args - Arguments to filter Spatial_ref_sys to count.
     * @example
     * // Count the number of Spatial_ref_sys
     * const count = await prisma.spatial_ref_sys.count({
     *   where: {
     *     // ... the filter for the Spatial_ref_sys we want to count
     *   }
     * })
    **/
    count<T extends spatial_ref_sysCountArgs>(
      args?: Subset<T, spatial_ref_sysCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Spatial_ref_sysCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Spatial_ref_sys.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Spatial_ref_sysAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Spatial_ref_sysAggregateArgs>(args: Subset<T, Spatial_ref_sysAggregateArgs>): Prisma.PrismaPromise<GetSpatial_ref_sysAggregateType<T>>

    /**
     * Group by Spatial_ref_sys.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spatial_ref_sysGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends spatial_ref_sysGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: spatial_ref_sysGroupByArgs['orderBy'] }
        : { orderBy?: spatial_ref_sysGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, spatial_ref_sysGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSpatial_ref_sysGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the spatial_ref_sys model
   */
  readonly fields: spatial_ref_sysFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for spatial_ref_sys.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__spatial_ref_sysClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the spatial_ref_sys model
   */
  interface spatial_ref_sysFieldRefs {
    readonly srid: FieldRef<"spatial_ref_sys", 'Int'>
    readonly auth_name: FieldRef<"spatial_ref_sys", 'String'>
    readonly auth_srid: FieldRef<"spatial_ref_sys", 'Int'>
    readonly srtext: FieldRef<"spatial_ref_sys", 'String'>
    readonly proj4text: FieldRef<"spatial_ref_sys", 'String'>
  }
    

  // Custom InputTypes
  /**
   * spatial_ref_sys findUnique
   */
  export type spatial_ref_sysFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spatial_ref_sys
     */
    select?: spatial_ref_sysSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spatial_ref_sys
     */
    omit?: spatial_ref_sysOmit<ExtArgs> | null
    /**
     * Filter, which spatial_ref_sys to fetch.
     */
    where: spatial_ref_sysWhereUniqueInput
  }

  /**
   * spatial_ref_sys findUniqueOrThrow
   */
  export type spatial_ref_sysFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spatial_ref_sys
     */
    select?: spatial_ref_sysSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spatial_ref_sys
     */
    omit?: spatial_ref_sysOmit<ExtArgs> | null
    /**
     * Filter, which spatial_ref_sys to fetch.
     */
    where: spatial_ref_sysWhereUniqueInput
  }

  /**
   * spatial_ref_sys findFirst
   */
  export type spatial_ref_sysFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spatial_ref_sys
     */
    select?: spatial_ref_sysSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spatial_ref_sys
     */
    omit?: spatial_ref_sysOmit<ExtArgs> | null
    /**
     * Filter, which spatial_ref_sys to fetch.
     */
    where?: spatial_ref_sysWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of spatial_ref_sys to fetch.
     */
    orderBy?: spatial_ref_sysOrderByWithRelationInput | spatial_ref_sysOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for spatial_ref_sys.
     */
    cursor?: spatial_ref_sysWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` spatial_ref_sys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` spatial_ref_sys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of spatial_ref_sys.
     */
    distinct?: Spatial_ref_sysScalarFieldEnum | Spatial_ref_sysScalarFieldEnum[]
  }

  /**
   * spatial_ref_sys findFirstOrThrow
   */
  export type spatial_ref_sysFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spatial_ref_sys
     */
    select?: spatial_ref_sysSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spatial_ref_sys
     */
    omit?: spatial_ref_sysOmit<ExtArgs> | null
    /**
     * Filter, which spatial_ref_sys to fetch.
     */
    where?: spatial_ref_sysWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of spatial_ref_sys to fetch.
     */
    orderBy?: spatial_ref_sysOrderByWithRelationInput | spatial_ref_sysOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for spatial_ref_sys.
     */
    cursor?: spatial_ref_sysWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` spatial_ref_sys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` spatial_ref_sys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of spatial_ref_sys.
     */
    distinct?: Spatial_ref_sysScalarFieldEnum | Spatial_ref_sysScalarFieldEnum[]
  }

  /**
   * spatial_ref_sys findMany
   */
  export type spatial_ref_sysFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spatial_ref_sys
     */
    select?: spatial_ref_sysSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spatial_ref_sys
     */
    omit?: spatial_ref_sysOmit<ExtArgs> | null
    /**
     * Filter, which spatial_ref_sys to fetch.
     */
    where?: spatial_ref_sysWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of spatial_ref_sys to fetch.
     */
    orderBy?: spatial_ref_sysOrderByWithRelationInput | spatial_ref_sysOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing spatial_ref_sys.
     */
    cursor?: spatial_ref_sysWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` spatial_ref_sys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` spatial_ref_sys.
     */
    skip?: number
    distinct?: Spatial_ref_sysScalarFieldEnum | Spatial_ref_sysScalarFieldEnum[]
  }

  /**
   * spatial_ref_sys create
   */
  export type spatial_ref_sysCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spatial_ref_sys
     */
    select?: spatial_ref_sysSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spatial_ref_sys
     */
    omit?: spatial_ref_sysOmit<ExtArgs> | null
    /**
     * The data needed to create a spatial_ref_sys.
     */
    data: XOR<spatial_ref_sysCreateInput, spatial_ref_sysUncheckedCreateInput>
  }

  /**
   * spatial_ref_sys createMany
   */
  export type spatial_ref_sysCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many spatial_ref_sys.
     */
    data: spatial_ref_sysCreateManyInput | spatial_ref_sysCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * spatial_ref_sys createManyAndReturn
   */
  export type spatial_ref_sysCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spatial_ref_sys
     */
    select?: spatial_ref_sysSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the spatial_ref_sys
     */
    omit?: spatial_ref_sysOmit<ExtArgs> | null
    /**
     * The data used to create many spatial_ref_sys.
     */
    data: spatial_ref_sysCreateManyInput | spatial_ref_sysCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * spatial_ref_sys update
   */
  export type spatial_ref_sysUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spatial_ref_sys
     */
    select?: spatial_ref_sysSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spatial_ref_sys
     */
    omit?: spatial_ref_sysOmit<ExtArgs> | null
    /**
     * The data needed to update a spatial_ref_sys.
     */
    data: XOR<spatial_ref_sysUpdateInput, spatial_ref_sysUncheckedUpdateInput>
    /**
     * Choose, which spatial_ref_sys to update.
     */
    where: spatial_ref_sysWhereUniqueInput
  }

  /**
   * spatial_ref_sys updateMany
   */
  export type spatial_ref_sysUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update spatial_ref_sys.
     */
    data: XOR<spatial_ref_sysUpdateManyMutationInput, spatial_ref_sysUncheckedUpdateManyInput>
    /**
     * Filter which spatial_ref_sys to update
     */
    where?: spatial_ref_sysWhereInput
    /**
     * Limit how many spatial_ref_sys to update.
     */
    limit?: number
  }

  /**
   * spatial_ref_sys updateManyAndReturn
   */
  export type spatial_ref_sysUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spatial_ref_sys
     */
    select?: spatial_ref_sysSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the spatial_ref_sys
     */
    omit?: spatial_ref_sysOmit<ExtArgs> | null
    /**
     * The data used to update spatial_ref_sys.
     */
    data: XOR<spatial_ref_sysUpdateManyMutationInput, spatial_ref_sysUncheckedUpdateManyInput>
    /**
     * Filter which spatial_ref_sys to update
     */
    where?: spatial_ref_sysWhereInput
    /**
     * Limit how many spatial_ref_sys to update.
     */
    limit?: number
  }

  /**
   * spatial_ref_sys upsert
   */
  export type spatial_ref_sysUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spatial_ref_sys
     */
    select?: spatial_ref_sysSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spatial_ref_sys
     */
    omit?: spatial_ref_sysOmit<ExtArgs> | null
    /**
     * The filter to search for the spatial_ref_sys to update in case it exists.
     */
    where: spatial_ref_sysWhereUniqueInput
    /**
     * In case the spatial_ref_sys found by the `where` argument doesn't exist, create a new spatial_ref_sys with this data.
     */
    create: XOR<spatial_ref_sysCreateInput, spatial_ref_sysUncheckedCreateInput>
    /**
     * In case the spatial_ref_sys was found with the provided `where` argument, update it with this data.
     */
    update: XOR<spatial_ref_sysUpdateInput, spatial_ref_sysUncheckedUpdateInput>
  }

  /**
   * spatial_ref_sys delete
   */
  export type spatial_ref_sysDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spatial_ref_sys
     */
    select?: spatial_ref_sysSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spatial_ref_sys
     */
    omit?: spatial_ref_sysOmit<ExtArgs> | null
    /**
     * Filter which spatial_ref_sys to delete.
     */
    where: spatial_ref_sysWhereUniqueInput
  }

  /**
   * spatial_ref_sys deleteMany
   */
  export type spatial_ref_sysDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which spatial_ref_sys to delete
     */
    where?: spatial_ref_sysWhereInput
    /**
     * Limit how many spatial_ref_sys to delete.
     */
    limit?: number
  }

  /**
   * spatial_ref_sys without action
   */
  export type spatial_ref_sysDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spatial_ref_sys
     */
    select?: spatial_ref_sysSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spatial_ref_sys
     */
    omit?: spatial_ref_sysOmit<ExtArgs> | null
  }


  /**
   * Model wards
   */

  export type AggregateWards = {
    _count: WardsCountAggregateOutputType | null
    _avg: WardsAvgAggregateOutputType | null
    _sum: WardsSumAggregateOutputType | null
    _min: WardsMinAggregateOutputType | null
    _max: WardsMaxAggregateOutputType | null
  }

  export type WardsAvgAggregateOutputType = {
    ward_code: number | null
    district_id: number | null
    region_id: number | null
    country_id: number | null
    general_locations_id: number | null
  }

  export type WardsSumAggregateOutputType = {
    ward_code: number | null
    district_id: number | null
    region_id: number | null
    country_id: number | null
    general_locations_id: number | null
  }

  export type WardsMinAggregateOutputType = {
    ward_name: string | null
    ward_code: number | null
    is_coastal_area: boolean | null
    coastal_area_type: string | null
    area_from_map: boolean | null
    district_id: number | null
    region_id: number | null
    country_id: number | null
    general_locations_id: number | null
  }

  export type WardsMaxAggregateOutputType = {
    ward_name: string | null
    ward_code: number | null
    is_coastal_area: boolean | null
    coastal_area_type: string | null
    area_from_map: boolean | null
    district_id: number | null
    region_id: number | null
    country_id: number | null
    general_locations_id: number | null
  }

  export type WardsCountAggregateOutputType = {
    ward_name: number
    ward_code: number
    is_coastal_area: number
    coastal_area_type: number
    area_from_map: number
    district_id: number
    region_id: number
    country_id: number
    general_locations_id: number
    _all: number
  }


  export type WardsAvgAggregateInputType = {
    ward_code?: true
    district_id?: true
    region_id?: true
    country_id?: true
    general_locations_id?: true
  }

  export type WardsSumAggregateInputType = {
    ward_code?: true
    district_id?: true
    region_id?: true
    country_id?: true
    general_locations_id?: true
  }

  export type WardsMinAggregateInputType = {
    ward_name?: true
    ward_code?: true
    is_coastal_area?: true
    coastal_area_type?: true
    area_from_map?: true
    district_id?: true
    region_id?: true
    country_id?: true
    general_locations_id?: true
  }

  export type WardsMaxAggregateInputType = {
    ward_name?: true
    ward_code?: true
    is_coastal_area?: true
    coastal_area_type?: true
    area_from_map?: true
    district_id?: true
    region_id?: true
    country_id?: true
    general_locations_id?: true
  }

  export type WardsCountAggregateInputType = {
    ward_name?: true
    ward_code?: true
    is_coastal_area?: true
    coastal_area_type?: true
    area_from_map?: true
    district_id?: true
    region_id?: true
    country_id?: true
    general_locations_id?: true
    _all?: true
  }

  export type WardsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which wards to aggregate.
     */
    where?: wardsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of wards to fetch.
     */
    orderBy?: wardsOrderByWithRelationInput | wardsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: wardsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` wards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` wards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned wards
    **/
    _count?: true | WardsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WardsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WardsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WardsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WardsMaxAggregateInputType
  }

  export type GetWardsAggregateType<T extends WardsAggregateArgs> = {
        [P in keyof T & keyof AggregateWards]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWards[P]>
      : GetScalarType<T[P], AggregateWards[P]>
  }




  export type wardsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: wardsWhereInput
    orderBy?: wardsOrderByWithAggregationInput | wardsOrderByWithAggregationInput[]
    by: WardsScalarFieldEnum[] | WardsScalarFieldEnum
    having?: wardsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WardsCountAggregateInputType | true
    _avg?: WardsAvgAggregateInputType
    _sum?: WardsSumAggregateInputType
    _min?: WardsMinAggregateInputType
    _max?: WardsMaxAggregateInputType
  }

  export type WardsGroupByOutputType = {
    ward_name: string | null
    ward_code: number
    is_coastal_area: boolean | null
    coastal_area_type: string | null
    area_from_map: boolean | null
    district_id: number | null
    region_id: number | null
    country_id: number | null
    general_locations_id: number | null
    _count: WardsCountAggregateOutputType | null
    _avg: WardsAvgAggregateOutputType | null
    _sum: WardsSumAggregateOutputType | null
    _min: WardsMinAggregateOutputType | null
    _max: WardsMaxAggregateOutputType | null
  }

  type GetWardsGroupByPayload<T extends wardsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WardsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WardsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WardsGroupByOutputType[P]>
            : GetScalarType<T[P], WardsGroupByOutputType[P]>
        }
      >
    >


  export type wardsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ward_name?: boolean
    ward_code?: boolean
    is_coastal_area?: boolean
    coastal_area_type?: boolean
    area_from_map?: boolean
    district_id?: boolean
    region_id?: boolean
    country_id?: boolean
    general_locations_id?: boolean
    countries?: boolean | wards$countriesArgs<ExtArgs>
    districts?: boolean | wards$districtsArgs<ExtArgs>
    general?: boolean | wards$generalArgs<ExtArgs>
    regions?: boolean | wards$regionsArgs<ExtArgs>
  }, ExtArgs["result"]["wards"]>

  export type wardsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ward_name?: boolean
    ward_code?: boolean
    is_coastal_area?: boolean
    coastal_area_type?: boolean
    area_from_map?: boolean
    district_id?: boolean
    region_id?: boolean
    country_id?: boolean
    general_locations_id?: boolean
    countries?: boolean | wards$countriesArgs<ExtArgs>
    districts?: boolean | wards$districtsArgs<ExtArgs>
    general?: boolean | wards$generalArgs<ExtArgs>
    regions?: boolean | wards$regionsArgs<ExtArgs>
  }, ExtArgs["result"]["wards"]>

  export type wardsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ward_name?: boolean
    ward_code?: boolean
    is_coastal_area?: boolean
    coastal_area_type?: boolean
    area_from_map?: boolean
    district_id?: boolean
    region_id?: boolean
    country_id?: boolean
    general_locations_id?: boolean
    countries?: boolean | wards$countriesArgs<ExtArgs>
    districts?: boolean | wards$districtsArgs<ExtArgs>
    general?: boolean | wards$generalArgs<ExtArgs>
    regions?: boolean | wards$regionsArgs<ExtArgs>
  }, ExtArgs["result"]["wards"]>

  export type wardsSelectScalar = {
    ward_name?: boolean
    ward_code?: boolean
    is_coastal_area?: boolean
    coastal_area_type?: boolean
    area_from_map?: boolean
    district_id?: boolean
    region_id?: boolean
    country_id?: boolean
    general_locations_id?: boolean
  }

  export type wardsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"ward_name" | "ward_code" | "is_coastal_area" | "coastal_area_type" | "area_from_map" | "district_id" | "region_id" | "country_id" | "general_locations_id", ExtArgs["result"]["wards"]>
  export type wardsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    countries?: boolean | wards$countriesArgs<ExtArgs>
    districts?: boolean | wards$districtsArgs<ExtArgs>
    general?: boolean | wards$generalArgs<ExtArgs>
    regions?: boolean | wards$regionsArgs<ExtArgs>
  }
  export type wardsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    countries?: boolean | wards$countriesArgs<ExtArgs>
    districts?: boolean | wards$districtsArgs<ExtArgs>
    general?: boolean | wards$generalArgs<ExtArgs>
    regions?: boolean | wards$regionsArgs<ExtArgs>
  }
  export type wardsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    countries?: boolean | wards$countriesArgs<ExtArgs>
    districts?: boolean | wards$districtsArgs<ExtArgs>
    general?: boolean | wards$generalArgs<ExtArgs>
    regions?: boolean | wards$regionsArgs<ExtArgs>
  }

  export type $wardsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "wards"
    objects: {
      countries: Prisma.$countriesPayload<ExtArgs> | null
      districts: Prisma.$districtsPayload<ExtArgs> | null
      general: Prisma.$generalPayload<ExtArgs> | null
      regions: Prisma.$regionsPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      ward_name: string | null
      ward_code: number
      is_coastal_area: boolean | null
      coastal_area_type: string | null
      area_from_map: boolean | null
      district_id: number | null
      region_id: number | null
      country_id: number | null
      general_locations_id: number | null
    }, ExtArgs["result"]["wards"]>
    composites: {}
  }

  type wardsGetPayload<S extends boolean | null | undefined | wardsDefaultArgs> = $Result.GetResult<Prisma.$wardsPayload, S>

  type wardsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<wardsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WardsCountAggregateInputType | true
    }

  export interface wardsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['wards'], meta: { name: 'wards' } }
    /**
     * Find zero or one Wards that matches the filter.
     * @param {wardsFindUniqueArgs} args - Arguments to find a Wards
     * @example
     * // Get one Wards
     * const wards = await prisma.wards.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends wardsFindUniqueArgs>(args: SelectSubset<T, wardsFindUniqueArgs<ExtArgs>>): Prisma__wardsClient<$Result.GetResult<Prisma.$wardsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Wards that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {wardsFindUniqueOrThrowArgs} args - Arguments to find a Wards
     * @example
     * // Get one Wards
     * const wards = await prisma.wards.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends wardsFindUniqueOrThrowArgs>(args: SelectSubset<T, wardsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__wardsClient<$Result.GetResult<Prisma.$wardsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Wards that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {wardsFindFirstArgs} args - Arguments to find a Wards
     * @example
     * // Get one Wards
     * const wards = await prisma.wards.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends wardsFindFirstArgs>(args?: SelectSubset<T, wardsFindFirstArgs<ExtArgs>>): Prisma__wardsClient<$Result.GetResult<Prisma.$wardsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Wards that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {wardsFindFirstOrThrowArgs} args - Arguments to find a Wards
     * @example
     * // Get one Wards
     * const wards = await prisma.wards.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends wardsFindFirstOrThrowArgs>(args?: SelectSubset<T, wardsFindFirstOrThrowArgs<ExtArgs>>): Prisma__wardsClient<$Result.GetResult<Prisma.$wardsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Wards that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {wardsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Wards
     * const wards = await prisma.wards.findMany()
     * 
     * // Get first 10 Wards
     * const wards = await prisma.wards.findMany({ take: 10 })
     * 
     * // Only select the `ward_name`
     * const wardsWithWard_nameOnly = await prisma.wards.findMany({ select: { ward_name: true } })
     * 
     */
    findMany<T extends wardsFindManyArgs>(args?: SelectSubset<T, wardsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$wardsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Wards.
     * @param {wardsCreateArgs} args - Arguments to create a Wards.
     * @example
     * // Create one Wards
     * const Wards = await prisma.wards.create({
     *   data: {
     *     // ... data to create a Wards
     *   }
     * })
     * 
     */
    create<T extends wardsCreateArgs>(args: SelectSubset<T, wardsCreateArgs<ExtArgs>>): Prisma__wardsClient<$Result.GetResult<Prisma.$wardsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Wards.
     * @param {wardsCreateManyArgs} args - Arguments to create many Wards.
     * @example
     * // Create many Wards
     * const wards = await prisma.wards.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends wardsCreateManyArgs>(args?: SelectSubset<T, wardsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Wards and returns the data saved in the database.
     * @param {wardsCreateManyAndReturnArgs} args - Arguments to create many Wards.
     * @example
     * // Create many Wards
     * const wards = await prisma.wards.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Wards and only return the `ward_name`
     * const wardsWithWard_nameOnly = await prisma.wards.createManyAndReturn({
     *   select: { ward_name: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends wardsCreateManyAndReturnArgs>(args?: SelectSubset<T, wardsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$wardsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Wards.
     * @param {wardsDeleteArgs} args - Arguments to delete one Wards.
     * @example
     * // Delete one Wards
     * const Wards = await prisma.wards.delete({
     *   where: {
     *     // ... filter to delete one Wards
     *   }
     * })
     * 
     */
    delete<T extends wardsDeleteArgs>(args: SelectSubset<T, wardsDeleteArgs<ExtArgs>>): Prisma__wardsClient<$Result.GetResult<Prisma.$wardsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Wards.
     * @param {wardsUpdateArgs} args - Arguments to update one Wards.
     * @example
     * // Update one Wards
     * const wards = await prisma.wards.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends wardsUpdateArgs>(args: SelectSubset<T, wardsUpdateArgs<ExtArgs>>): Prisma__wardsClient<$Result.GetResult<Prisma.$wardsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Wards.
     * @param {wardsDeleteManyArgs} args - Arguments to filter Wards to delete.
     * @example
     * // Delete a few Wards
     * const { count } = await prisma.wards.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends wardsDeleteManyArgs>(args?: SelectSubset<T, wardsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Wards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {wardsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Wards
     * const wards = await prisma.wards.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends wardsUpdateManyArgs>(args: SelectSubset<T, wardsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Wards and returns the data updated in the database.
     * @param {wardsUpdateManyAndReturnArgs} args - Arguments to update many Wards.
     * @example
     * // Update many Wards
     * const wards = await prisma.wards.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Wards and only return the `ward_name`
     * const wardsWithWard_nameOnly = await prisma.wards.updateManyAndReturn({
     *   select: { ward_name: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends wardsUpdateManyAndReturnArgs>(args: SelectSubset<T, wardsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$wardsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Wards.
     * @param {wardsUpsertArgs} args - Arguments to update or create a Wards.
     * @example
     * // Update or create a Wards
     * const wards = await prisma.wards.upsert({
     *   create: {
     *     // ... data to create a Wards
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Wards we want to update
     *   }
     * })
     */
    upsert<T extends wardsUpsertArgs>(args: SelectSubset<T, wardsUpsertArgs<ExtArgs>>): Prisma__wardsClient<$Result.GetResult<Prisma.$wardsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Wards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {wardsCountArgs} args - Arguments to filter Wards to count.
     * @example
     * // Count the number of Wards
     * const count = await prisma.wards.count({
     *   where: {
     *     // ... the filter for the Wards we want to count
     *   }
     * })
    **/
    count<T extends wardsCountArgs>(
      args?: Subset<T, wardsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WardsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Wards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WardsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WardsAggregateArgs>(args: Subset<T, WardsAggregateArgs>): Prisma.PrismaPromise<GetWardsAggregateType<T>>

    /**
     * Group by Wards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {wardsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends wardsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: wardsGroupByArgs['orderBy'] }
        : { orderBy?: wardsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, wardsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWardsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the wards model
   */
  readonly fields: wardsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for wards.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__wardsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    countries<T extends wards$countriesArgs<ExtArgs> = {}>(args?: Subset<T, wards$countriesArgs<ExtArgs>>): Prisma__countriesClient<$Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    districts<T extends wards$districtsArgs<ExtArgs> = {}>(args?: Subset<T, wards$districtsArgs<ExtArgs>>): Prisma__districtsClient<$Result.GetResult<Prisma.$districtsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    general<T extends wards$generalArgs<ExtArgs> = {}>(args?: Subset<T, wards$generalArgs<ExtArgs>>): Prisma__generalClient<$Result.GetResult<Prisma.$generalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    regions<T extends wards$regionsArgs<ExtArgs> = {}>(args?: Subset<T, wards$regionsArgs<ExtArgs>>): Prisma__regionsClient<$Result.GetResult<Prisma.$regionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the wards model
   */
  interface wardsFieldRefs {
    readonly ward_name: FieldRef<"wards", 'String'>
    readonly ward_code: FieldRef<"wards", 'Int'>
    readonly is_coastal_area: FieldRef<"wards", 'Boolean'>
    readonly coastal_area_type: FieldRef<"wards", 'String'>
    readonly area_from_map: FieldRef<"wards", 'Boolean'>
    readonly district_id: FieldRef<"wards", 'Int'>
    readonly region_id: FieldRef<"wards", 'Int'>
    readonly country_id: FieldRef<"wards", 'Int'>
    readonly general_locations_id: FieldRef<"wards", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * wards findUnique
   */
  export type wardsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wards
     */
    select?: wardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the wards
     */
    omit?: wardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: wardsInclude<ExtArgs> | null
    /**
     * Filter, which wards to fetch.
     */
    where: wardsWhereUniqueInput
  }

  /**
   * wards findUniqueOrThrow
   */
  export type wardsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wards
     */
    select?: wardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the wards
     */
    omit?: wardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: wardsInclude<ExtArgs> | null
    /**
     * Filter, which wards to fetch.
     */
    where: wardsWhereUniqueInput
  }

  /**
   * wards findFirst
   */
  export type wardsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wards
     */
    select?: wardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the wards
     */
    omit?: wardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: wardsInclude<ExtArgs> | null
    /**
     * Filter, which wards to fetch.
     */
    where?: wardsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of wards to fetch.
     */
    orderBy?: wardsOrderByWithRelationInput | wardsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for wards.
     */
    cursor?: wardsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` wards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` wards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of wards.
     */
    distinct?: WardsScalarFieldEnum | WardsScalarFieldEnum[]
  }

  /**
   * wards findFirstOrThrow
   */
  export type wardsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wards
     */
    select?: wardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the wards
     */
    omit?: wardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: wardsInclude<ExtArgs> | null
    /**
     * Filter, which wards to fetch.
     */
    where?: wardsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of wards to fetch.
     */
    orderBy?: wardsOrderByWithRelationInput | wardsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for wards.
     */
    cursor?: wardsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` wards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` wards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of wards.
     */
    distinct?: WardsScalarFieldEnum | WardsScalarFieldEnum[]
  }

  /**
   * wards findMany
   */
  export type wardsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wards
     */
    select?: wardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the wards
     */
    omit?: wardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: wardsInclude<ExtArgs> | null
    /**
     * Filter, which wards to fetch.
     */
    where?: wardsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of wards to fetch.
     */
    orderBy?: wardsOrderByWithRelationInput | wardsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing wards.
     */
    cursor?: wardsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` wards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` wards.
     */
    skip?: number
    distinct?: WardsScalarFieldEnum | WardsScalarFieldEnum[]
  }

  /**
   * wards create
   */
  export type wardsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wards
     */
    select?: wardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the wards
     */
    omit?: wardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: wardsInclude<ExtArgs> | null
    /**
     * The data needed to create a wards.
     */
    data: XOR<wardsCreateInput, wardsUncheckedCreateInput>
  }

  /**
   * wards createMany
   */
  export type wardsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many wards.
     */
    data: wardsCreateManyInput | wardsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * wards createManyAndReturn
   */
  export type wardsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wards
     */
    select?: wardsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the wards
     */
    omit?: wardsOmit<ExtArgs> | null
    /**
     * The data used to create many wards.
     */
    data: wardsCreateManyInput | wardsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: wardsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * wards update
   */
  export type wardsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wards
     */
    select?: wardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the wards
     */
    omit?: wardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: wardsInclude<ExtArgs> | null
    /**
     * The data needed to update a wards.
     */
    data: XOR<wardsUpdateInput, wardsUncheckedUpdateInput>
    /**
     * Choose, which wards to update.
     */
    where: wardsWhereUniqueInput
  }

  /**
   * wards updateMany
   */
  export type wardsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update wards.
     */
    data: XOR<wardsUpdateManyMutationInput, wardsUncheckedUpdateManyInput>
    /**
     * Filter which wards to update
     */
    where?: wardsWhereInput
    /**
     * Limit how many wards to update.
     */
    limit?: number
  }

  /**
   * wards updateManyAndReturn
   */
  export type wardsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wards
     */
    select?: wardsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the wards
     */
    omit?: wardsOmit<ExtArgs> | null
    /**
     * The data used to update wards.
     */
    data: XOR<wardsUpdateManyMutationInput, wardsUncheckedUpdateManyInput>
    /**
     * Filter which wards to update
     */
    where?: wardsWhereInput
    /**
     * Limit how many wards to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: wardsIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * wards upsert
   */
  export type wardsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wards
     */
    select?: wardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the wards
     */
    omit?: wardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: wardsInclude<ExtArgs> | null
    /**
     * The filter to search for the wards to update in case it exists.
     */
    where: wardsWhereUniqueInput
    /**
     * In case the wards found by the `where` argument doesn't exist, create a new wards with this data.
     */
    create: XOR<wardsCreateInput, wardsUncheckedCreateInput>
    /**
     * In case the wards was found with the provided `where` argument, update it with this data.
     */
    update: XOR<wardsUpdateInput, wardsUncheckedUpdateInput>
  }

  /**
   * wards delete
   */
  export type wardsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wards
     */
    select?: wardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the wards
     */
    omit?: wardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: wardsInclude<ExtArgs> | null
    /**
     * Filter which wards to delete.
     */
    where: wardsWhereUniqueInput
  }

  /**
   * wards deleteMany
   */
  export type wardsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which wards to delete
     */
    where?: wardsWhereInput
    /**
     * Limit how many wards to delete.
     */
    limit?: number
  }

  /**
   * wards.countries
   */
  export type wards$countriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the countries
     */
    select?: countriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the countries
     */
    omit?: countriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: countriesInclude<ExtArgs> | null
    where?: countriesWhereInput
  }

  /**
   * wards.districts
   */
  export type wards$districtsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the districts
     */
    select?: districtsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the districts
     */
    omit?: districtsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: districtsInclude<ExtArgs> | null
    where?: districtsWhereInput
  }

  /**
   * wards.general
   */
  export type wards$generalArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the general
     */
    select?: generalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the general
     */
    omit?: generalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: generalInclude<ExtArgs> | null
    where?: generalWhereInput
  }

  /**
   * wards.regions
   */
  export type wards$regionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the regions
     */
    select?: regionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the regions
     */
    omit?: regionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: regionsInclude<ExtArgs> | null
    where?: regionsWhereInput
  }

  /**
   * wards without action
   */
  export type wardsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wards
     */
    select?: wardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the wards
     */
    omit?: wardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: wardsInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const CountriesScalarFieldEnum: {
    id: 'id',
    iso: 'iso',
    name: 'name',
    nicename: 'nicename',
    iso3: 'iso3',
    numcode: 'numcode',
    phonecode: 'phonecode'
  };

  export type CountriesScalarFieldEnum = (typeof CountriesScalarFieldEnum)[keyof typeof CountriesScalarFieldEnum]


  export const DistrictsScalarFieldEnum: {
    district_name: 'district_name',
    district_code: 'district_code',
    is_coastal_area: 'is_coastal_area',
    coastal_area_type: 'coastal_area_type',
    area_from_map: 'area_from_map',
    general_locations_id: 'general_locations_id',
    region_id: 'region_id',
    country_id: 'country_id'
  };

  export type DistrictsScalarFieldEnum = (typeof DistrictsScalarFieldEnum)[keyof typeof DistrictsScalarFieldEnum]


  export const GeneralScalarFieldEnum: {
    id: 'id',
    country_id: 'country_id',
    region: 'region',
    regioncode: 'regioncode',
    district: 'district',
    districtcode: 'districtcode',
    ward: 'ward',
    wardcode: 'wardcode',
    street: 'street'
  };

  export type GeneralScalarFieldEnum = (typeof GeneralScalarFieldEnum)[keyof typeof GeneralScalarFieldEnum]


  export const PlacesScalarFieldEnum: {
    id: 'id',
    place_name: 'place_name',
    is_coastal_area: 'is_coastal_area',
    coastal_area_type: 'coastal_area_type',
    area_from_map: 'area_from_map',
    ward_id: 'ward_id',
    district_id: 'district_id',
    region_id: 'region_id',
    country_id: 'country_id',
    general_locations_id: 'general_locations_id'
  };

  export type PlacesScalarFieldEnum = (typeof PlacesScalarFieldEnum)[keyof typeof PlacesScalarFieldEnum]


  export const RegionsScalarFieldEnum: {
    region_name: 'region_name',
    region_code: 'region_code',
    is_coastal_area: 'is_coastal_area',
    area_from_map: 'area_from_map',
    coastal_area_type: 'coastal_area_type',
    general_locations_id: 'general_locations_id',
    country_id: 'country_id'
  };

  export type RegionsScalarFieldEnum = (typeof RegionsScalarFieldEnum)[keyof typeof RegionsScalarFieldEnum]


  export const Spatial_ref_sysScalarFieldEnum: {
    srid: 'srid',
    auth_name: 'auth_name',
    auth_srid: 'auth_srid',
    srtext: 'srtext',
    proj4text: 'proj4text'
  };

  export type Spatial_ref_sysScalarFieldEnum = (typeof Spatial_ref_sysScalarFieldEnum)[keyof typeof Spatial_ref_sysScalarFieldEnum]


  export const WardsScalarFieldEnum: {
    ward_name: 'ward_name',
    ward_code: 'ward_code',
    is_coastal_area: 'is_coastal_area',
    coastal_area_type: 'coastal_area_type',
    area_from_map: 'area_from_map',
    district_id: 'district_id',
    region_id: 'region_id',
    country_id: 'country_id',
    general_locations_id: 'general_locations_id'
  };

  export type WardsScalarFieldEnum = (typeof WardsScalarFieldEnum)[keyof typeof WardsScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type countriesWhereInput = {
    AND?: countriesWhereInput | countriesWhereInput[]
    OR?: countriesWhereInput[]
    NOT?: countriesWhereInput | countriesWhereInput[]
    id?: IntFilter<"countries"> | number
    iso?: StringFilter<"countries"> | string
    name?: StringFilter<"countries"> | string
    nicename?: StringFilter<"countries"> | string
    iso3?: StringNullableFilter<"countries"> | string | null
    numcode?: IntNullableFilter<"countries"> | number | null
    phonecode?: IntFilter<"countries"> | number
    districts?: DistrictsListRelationFilter
    regions?: RegionsListRelationFilter
    wards?: WardsListRelationFilter
  }

  export type countriesOrderByWithRelationInput = {
    id?: SortOrder
    iso?: SortOrder
    name?: SortOrder
    nicename?: SortOrder
    iso3?: SortOrderInput | SortOrder
    numcode?: SortOrderInput | SortOrder
    phonecode?: SortOrder
    districts?: districtsOrderByRelationAggregateInput
    regions?: regionsOrderByRelationAggregateInput
    wards?: wardsOrderByRelationAggregateInput
  }

  export type countriesWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    iso?: string
    AND?: countriesWhereInput | countriesWhereInput[]
    OR?: countriesWhereInput[]
    NOT?: countriesWhereInput | countriesWhereInput[]
    name?: StringFilter<"countries"> | string
    nicename?: StringFilter<"countries"> | string
    iso3?: StringNullableFilter<"countries"> | string | null
    numcode?: IntNullableFilter<"countries"> | number | null
    phonecode?: IntFilter<"countries"> | number
    districts?: DistrictsListRelationFilter
    regions?: RegionsListRelationFilter
    wards?: WardsListRelationFilter
  }, "id" | "iso">

  export type countriesOrderByWithAggregationInput = {
    id?: SortOrder
    iso?: SortOrder
    name?: SortOrder
    nicename?: SortOrder
    iso3?: SortOrderInput | SortOrder
    numcode?: SortOrderInput | SortOrder
    phonecode?: SortOrder
    _count?: countriesCountOrderByAggregateInput
    _avg?: countriesAvgOrderByAggregateInput
    _max?: countriesMaxOrderByAggregateInput
    _min?: countriesMinOrderByAggregateInput
    _sum?: countriesSumOrderByAggregateInput
  }

  export type countriesScalarWhereWithAggregatesInput = {
    AND?: countriesScalarWhereWithAggregatesInput | countriesScalarWhereWithAggregatesInput[]
    OR?: countriesScalarWhereWithAggregatesInput[]
    NOT?: countriesScalarWhereWithAggregatesInput | countriesScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"countries"> | number
    iso?: StringWithAggregatesFilter<"countries"> | string
    name?: StringWithAggregatesFilter<"countries"> | string
    nicename?: StringWithAggregatesFilter<"countries"> | string
    iso3?: StringNullableWithAggregatesFilter<"countries"> | string | null
    numcode?: IntNullableWithAggregatesFilter<"countries"> | number | null
    phonecode?: IntWithAggregatesFilter<"countries"> | number
  }

  export type districtsWhereInput = {
    AND?: districtsWhereInput | districtsWhereInput[]
    OR?: districtsWhereInput[]
    NOT?: districtsWhereInput | districtsWhereInput[]
    district_name?: StringNullableFilter<"districts"> | string | null
    district_code?: IntFilter<"districts"> | number
    is_coastal_area?: BoolNullableFilter<"districts"> | boolean | null
    coastal_area_type?: StringNullableFilter<"districts"> | string | null
    area_from_map?: BoolNullableFilter<"districts"> | boolean | null
    general_locations_id?: IntNullableFilter<"districts"> | number | null
    region_id?: IntNullableFilter<"districts"> | number | null
    country_id?: IntNullableFilter<"districts"> | number | null
    countries?: XOR<CountriesNullableScalarRelationFilter, countriesWhereInput> | null
    general?: XOR<GeneralNullableScalarRelationFilter, generalWhereInput> | null
    regions?: XOR<RegionsNullableScalarRelationFilter, regionsWhereInput> | null
    wards?: WardsListRelationFilter
  }

  export type districtsOrderByWithRelationInput = {
    district_name?: SortOrderInput | SortOrder
    district_code?: SortOrder
    is_coastal_area?: SortOrderInput | SortOrder
    coastal_area_type?: SortOrderInput | SortOrder
    area_from_map?: SortOrderInput | SortOrder
    general_locations_id?: SortOrderInput | SortOrder
    region_id?: SortOrderInput | SortOrder
    country_id?: SortOrderInput | SortOrder
    countries?: countriesOrderByWithRelationInput
    general?: generalOrderByWithRelationInput
    regions?: regionsOrderByWithRelationInput
    wards?: wardsOrderByRelationAggregateInput
  }

  export type districtsWhereUniqueInput = Prisma.AtLeast<{
    district_code?: number
    AND?: districtsWhereInput | districtsWhereInput[]
    OR?: districtsWhereInput[]
    NOT?: districtsWhereInput | districtsWhereInput[]
    district_name?: StringNullableFilter<"districts"> | string | null
    is_coastal_area?: BoolNullableFilter<"districts"> | boolean | null
    coastal_area_type?: StringNullableFilter<"districts"> | string | null
    area_from_map?: BoolNullableFilter<"districts"> | boolean | null
    general_locations_id?: IntNullableFilter<"districts"> | number | null
    region_id?: IntNullableFilter<"districts"> | number | null
    country_id?: IntNullableFilter<"districts"> | number | null
    countries?: XOR<CountriesNullableScalarRelationFilter, countriesWhereInput> | null
    general?: XOR<GeneralNullableScalarRelationFilter, generalWhereInput> | null
    regions?: XOR<RegionsNullableScalarRelationFilter, regionsWhereInput> | null
    wards?: WardsListRelationFilter
  }, "district_code">

  export type districtsOrderByWithAggregationInput = {
    district_name?: SortOrderInput | SortOrder
    district_code?: SortOrder
    is_coastal_area?: SortOrderInput | SortOrder
    coastal_area_type?: SortOrderInput | SortOrder
    area_from_map?: SortOrderInput | SortOrder
    general_locations_id?: SortOrderInput | SortOrder
    region_id?: SortOrderInput | SortOrder
    country_id?: SortOrderInput | SortOrder
    _count?: districtsCountOrderByAggregateInput
    _avg?: districtsAvgOrderByAggregateInput
    _max?: districtsMaxOrderByAggregateInput
    _min?: districtsMinOrderByAggregateInput
    _sum?: districtsSumOrderByAggregateInput
  }

  export type districtsScalarWhereWithAggregatesInput = {
    AND?: districtsScalarWhereWithAggregatesInput | districtsScalarWhereWithAggregatesInput[]
    OR?: districtsScalarWhereWithAggregatesInput[]
    NOT?: districtsScalarWhereWithAggregatesInput | districtsScalarWhereWithAggregatesInput[]
    district_name?: StringNullableWithAggregatesFilter<"districts"> | string | null
    district_code?: IntWithAggregatesFilter<"districts"> | number
    is_coastal_area?: BoolNullableWithAggregatesFilter<"districts"> | boolean | null
    coastal_area_type?: StringNullableWithAggregatesFilter<"districts"> | string | null
    area_from_map?: BoolNullableWithAggregatesFilter<"districts"> | boolean | null
    general_locations_id?: IntNullableWithAggregatesFilter<"districts"> | number | null
    region_id?: IntNullableWithAggregatesFilter<"districts"> | number | null
    country_id?: IntNullableWithAggregatesFilter<"districts"> | number | null
  }

  export type generalWhereInput = {
    AND?: generalWhereInput | generalWhereInput[]
    OR?: generalWhereInput[]
    NOT?: generalWhereInput | generalWhereInput[]
    id?: IntFilter<"general"> | number
    country_id?: IntNullableFilter<"general"> | number | null
    region?: StringFilter<"general"> | string
    regioncode?: IntFilter<"general"> | number
    district?: StringFilter<"general"> | string
    districtcode?: IntFilter<"general"> | number
    ward?: StringFilter<"general"> | string
    wardcode?: IntFilter<"general"> | number
    street?: StringNullableFilter<"general"> | string | null
    districts?: DistrictsListRelationFilter
    places?: PlacesListRelationFilter
    regions?: RegionsListRelationFilter
    wards?: WardsListRelationFilter
  }

  export type generalOrderByWithRelationInput = {
    id?: SortOrder
    country_id?: SortOrderInput | SortOrder
    region?: SortOrder
    regioncode?: SortOrder
    district?: SortOrder
    districtcode?: SortOrder
    ward?: SortOrder
    wardcode?: SortOrder
    street?: SortOrderInput | SortOrder
    districts?: districtsOrderByRelationAggregateInput
    places?: placesOrderByRelationAggregateInput
    regions?: regionsOrderByRelationAggregateInput
    wards?: wardsOrderByRelationAggregateInput
  }

  export type generalWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: generalWhereInput | generalWhereInput[]
    OR?: generalWhereInput[]
    NOT?: generalWhereInput | generalWhereInput[]
    country_id?: IntNullableFilter<"general"> | number | null
    region?: StringFilter<"general"> | string
    regioncode?: IntFilter<"general"> | number
    district?: StringFilter<"general"> | string
    districtcode?: IntFilter<"general"> | number
    ward?: StringFilter<"general"> | string
    wardcode?: IntFilter<"general"> | number
    street?: StringNullableFilter<"general"> | string | null
    districts?: DistrictsListRelationFilter
    places?: PlacesListRelationFilter
    regions?: RegionsListRelationFilter
    wards?: WardsListRelationFilter
  }, "id">

  export type generalOrderByWithAggregationInput = {
    id?: SortOrder
    country_id?: SortOrderInput | SortOrder
    region?: SortOrder
    regioncode?: SortOrder
    district?: SortOrder
    districtcode?: SortOrder
    ward?: SortOrder
    wardcode?: SortOrder
    street?: SortOrderInput | SortOrder
    _count?: generalCountOrderByAggregateInput
    _avg?: generalAvgOrderByAggregateInput
    _max?: generalMaxOrderByAggregateInput
    _min?: generalMinOrderByAggregateInput
    _sum?: generalSumOrderByAggregateInput
  }

  export type generalScalarWhereWithAggregatesInput = {
    AND?: generalScalarWhereWithAggregatesInput | generalScalarWhereWithAggregatesInput[]
    OR?: generalScalarWhereWithAggregatesInput[]
    NOT?: generalScalarWhereWithAggregatesInput | generalScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"general"> | number
    country_id?: IntNullableWithAggregatesFilter<"general"> | number | null
    region?: StringWithAggregatesFilter<"general"> | string
    regioncode?: IntWithAggregatesFilter<"general"> | number
    district?: StringWithAggregatesFilter<"general"> | string
    districtcode?: IntWithAggregatesFilter<"general"> | number
    ward?: StringWithAggregatesFilter<"general"> | string
    wardcode?: IntWithAggregatesFilter<"general"> | number
    street?: StringNullableWithAggregatesFilter<"general"> | string | null
  }

  export type placesWhereInput = {
    AND?: placesWhereInput | placesWhereInput[]
    OR?: placesWhereInput[]
    NOT?: placesWhereInput | placesWhereInput[]
    id?: IntFilter<"places"> | number
    place_name?: StringNullableFilter<"places"> | string | null
    is_coastal_area?: BoolNullableFilter<"places"> | boolean | null
    coastal_area_type?: StringNullableFilter<"places"> | string | null
    area_from_map?: BoolNullableFilter<"places"> | boolean | null
    ward_id?: IntNullableFilter<"places"> | number | null
    district_id?: IntNullableFilter<"places"> | number | null
    region_id?: IntNullableFilter<"places"> | number | null
    country_id?: IntNullableFilter<"places"> | number | null
    general_locations_id?: IntNullableFilter<"places"> | number | null
    general?: XOR<GeneralNullableScalarRelationFilter, generalWhereInput> | null
  }

  export type placesOrderByWithRelationInput = {
    id?: SortOrder
    place_name?: SortOrderInput | SortOrder
    is_coastal_area?: SortOrderInput | SortOrder
    coastal_area_type?: SortOrderInput | SortOrder
    area_from_map?: SortOrderInput | SortOrder
    ward_id?: SortOrderInput | SortOrder
    district_id?: SortOrderInput | SortOrder
    region_id?: SortOrderInput | SortOrder
    country_id?: SortOrderInput | SortOrder
    general_locations_id?: SortOrderInput | SortOrder
    general?: generalOrderByWithRelationInput
  }

  export type placesWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: placesWhereInput | placesWhereInput[]
    OR?: placesWhereInput[]
    NOT?: placesWhereInput | placesWhereInput[]
    place_name?: StringNullableFilter<"places"> | string | null
    is_coastal_area?: BoolNullableFilter<"places"> | boolean | null
    coastal_area_type?: StringNullableFilter<"places"> | string | null
    area_from_map?: BoolNullableFilter<"places"> | boolean | null
    ward_id?: IntNullableFilter<"places"> | number | null
    district_id?: IntNullableFilter<"places"> | number | null
    region_id?: IntNullableFilter<"places"> | number | null
    country_id?: IntNullableFilter<"places"> | number | null
    general_locations_id?: IntNullableFilter<"places"> | number | null
    general?: XOR<GeneralNullableScalarRelationFilter, generalWhereInput> | null
  }, "id">

  export type placesOrderByWithAggregationInput = {
    id?: SortOrder
    place_name?: SortOrderInput | SortOrder
    is_coastal_area?: SortOrderInput | SortOrder
    coastal_area_type?: SortOrderInput | SortOrder
    area_from_map?: SortOrderInput | SortOrder
    ward_id?: SortOrderInput | SortOrder
    district_id?: SortOrderInput | SortOrder
    region_id?: SortOrderInput | SortOrder
    country_id?: SortOrderInput | SortOrder
    general_locations_id?: SortOrderInput | SortOrder
    _count?: placesCountOrderByAggregateInput
    _avg?: placesAvgOrderByAggregateInput
    _max?: placesMaxOrderByAggregateInput
    _min?: placesMinOrderByAggregateInput
    _sum?: placesSumOrderByAggregateInput
  }

  export type placesScalarWhereWithAggregatesInput = {
    AND?: placesScalarWhereWithAggregatesInput | placesScalarWhereWithAggregatesInput[]
    OR?: placesScalarWhereWithAggregatesInput[]
    NOT?: placesScalarWhereWithAggregatesInput | placesScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"places"> | number
    place_name?: StringNullableWithAggregatesFilter<"places"> | string | null
    is_coastal_area?: BoolNullableWithAggregatesFilter<"places"> | boolean | null
    coastal_area_type?: StringNullableWithAggregatesFilter<"places"> | string | null
    area_from_map?: BoolNullableWithAggregatesFilter<"places"> | boolean | null
    ward_id?: IntNullableWithAggregatesFilter<"places"> | number | null
    district_id?: IntNullableWithAggregatesFilter<"places"> | number | null
    region_id?: IntNullableWithAggregatesFilter<"places"> | number | null
    country_id?: IntNullableWithAggregatesFilter<"places"> | number | null
    general_locations_id?: IntNullableWithAggregatesFilter<"places"> | number | null
  }

  export type regionsWhereInput = {
    AND?: regionsWhereInput | regionsWhereInput[]
    OR?: regionsWhereInput[]
    NOT?: regionsWhereInput | regionsWhereInput[]
    region_name?: StringNullableFilter<"regions"> | string | null
    region_code?: IntFilter<"regions"> | number
    is_coastal_area?: BoolNullableFilter<"regions"> | boolean | null
    area_from_map?: BoolNullableFilter<"regions"> | boolean | null
    coastal_area_type?: StringNullableFilter<"regions"> | string | null
    general_locations_id?: IntNullableFilter<"regions"> | number | null
    country_id?: IntNullableFilter<"regions"> | number | null
    districts?: DistrictsListRelationFilter
    countries?: XOR<CountriesNullableScalarRelationFilter, countriesWhereInput> | null
    general?: XOR<GeneralNullableScalarRelationFilter, generalWhereInput> | null
    wards?: WardsListRelationFilter
  }

  export type regionsOrderByWithRelationInput = {
    region_name?: SortOrderInput | SortOrder
    region_code?: SortOrder
    is_coastal_area?: SortOrderInput | SortOrder
    area_from_map?: SortOrderInput | SortOrder
    coastal_area_type?: SortOrderInput | SortOrder
    general_locations_id?: SortOrderInput | SortOrder
    country_id?: SortOrderInput | SortOrder
    districts?: districtsOrderByRelationAggregateInput
    countries?: countriesOrderByWithRelationInput
    general?: generalOrderByWithRelationInput
    wards?: wardsOrderByRelationAggregateInput
  }

  export type regionsWhereUniqueInput = Prisma.AtLeast<{
    region_code?: number
    AND?: regionsWhereInput | regionsWhereInput[]
    OR?: regionsWhereInput[]
    NOT?: regionsWhereInput | regionsWhereInput[]
    region_name?: StringNullableFilter<"regions"> | string | null
    is_coastal_area?: BoolNullableFilter<"regions"> | boolean | null
    area_from_map?: BoolNullableFilter<"regions"> | boolean | null
    coastal_area_type?: StringNullableFilter<"regions"> | string | null
    general_locations_id?: IntNullableFilter<"regions"> | number | null
    country_id?: IntNullableFilter<"regions"> | number | null
    districts?: DistrictsListRelationFilter
    countries?: XOR<CountriesNullableScalarRelationFilter, countriesWhereInput> | null
    general?: XOR<GeneralNullableScalarRelationFilter, generalWhereInput> | null
    wards?: WardsListRelationFilter
  }, "region_code">

  export type regionsOrderByWithAggregationInput = {
    region_name?: SortOrderInput | SortOrder
    region_code?: SortOrder
    is_coastal_area?: SortOrderInput | SortOrder
    area_from_map?: SortOrderInput | SortOrder
    coastal_area_type?: SortOrderInput | SortOrder
    general_locations_id?: SortOrderInput | SortOrder
    country_id?: SortOrderInput | SortOrder
    _count?: regionsCountOrderByAggregateInput
    _avg?: regionsAvgOrderByAggregateInput
    _max?: regionsMaxOrderByAggregateInput
    _min?: regionsMinOrderByAggregateInput
    _sum?: regionsSumOrderByAggregateInput
  }

  export type regionsScalarWhereWithAggregatesInput = {
    AND?: regionsScalarWhereWithAggregatesInput | regionsScalarWhereWithAggregatesInput[]
    OR?: regionsScalarWhereWithAggregatesInput[]
    NOT?: regionsScalarWhereWithAggregatesInput | regionsScalarWhereWithAggregatesInput[]
    region_name?: StringNullableWithAggregatesFilter<"regions"> | string | null
    region_code?: IntWithAggregatesFilter<"regions"> | number
    is_coastal_area?: BoolNullableWithAggregatesFilter<"regions"> | boolean | null
    area_from_map?: BoolNullableWithAggregatesFilter<"regions"> | boolean | null
    coastal_area_type?: StringNullableWithAggregatesFilter<"regions"> | string | null
    general_locations_id?: IntNullableWithAggregatesFilter<"regions"> | number | null
    country_id?: IntNullableWithAggregatesFilter<"regions"> | number | null
  }

  export type spatial_ref_sysWhereInput = {
    AND?: spatial_ref_sysWhereInput | spatial_ref_sysWhereInput[]
    OR?: spatial_ref_sysWhereInput[]
    NOT?: spatial_ref_sysWhereInput | spatial_ref_sysWhereInput[]
    srid?: IntFilter<"spatial_ref_sys"> | number
    auth_name?: StringNullableFilter<"spatial_ref_sys"> | string | null
    auth_srid?: IntNullableFilter<"spatial_ref_sys"> | number | null
    srtext?: StringNullableFilter<"spatial_ref_sys"> | string | null
    proj4text?: StringNullableFilter<"spatial_ref_sys"> | string | null
  }

  export type spatial_ref_sysOrderByWithRelationInput = {
    srid?: SortOrder
    auth_name?: SortOrderInput | SortOrder
    auth_srid?: SortOrderInput | SortOrder
    srtext?: SortOrderInput | SortOrder
    proj4text?: SortOrderInput | SortOrder
  }

  export type spatial_ref_sysWhereUniqueInput = Prisma.AtLeast<{
    srid?: number
    AND?: spatial_ref_sysWhereInput | spatial_ref_sysWhereInput[]
    OR?: spatial_ref_sysWhereInput[]
    NOT?: spatial_ref_sysWhereInput | spatial_ref_sysWhereInput[]
    auth_name?: StringNullableFilter<"spatial_ref_sys"> | string | null
    auth_srid?: IntNullableFilter<"spatial_ref_sys"> | number | null
    srtext?: StringNullableFilter<"spatial_ref_sys"> | string | null
    proj4text?: StringNullableFilter<"spatial_ref_sys"> | string | null
  }, "srid">

  export type spatial_ref_sysOrderByWithAggregationInput = {
    srid?: SortOrder
    auth_name?: SortOrderInput | SortOrder
    auth_srid?: SortOrderInput | SortOrder
    srtext?: SortOrderInput | SortOrder
    proj4text?: SortOrderInput | SortOrder
    _count?: spatial_ref_sysCountOrderByAggregateInput
    _avg?: spatial_ref_sysAvgOrderByAggregateInput
    _max?: spatial_ref_sysMaxOrderByAggregateInput
    _min?: spatial_ref_sysMinOrderByAggregateInput
    _sum?: spatial_ref_sysSumOrderByAggregateInput
  }

  export type spatial_ref_sysScalarWhereWithAggregatesInput = {
    AND?: spatial_ref_sysScalarWhereWithAggregatesInput | spatial_ref_sysScalarWhereWithAggregatesInput[]
    OR?: spatial_ref_sysScalarWhereWithAggregatesInput[]
    NOT?: spatial_ref_sysScalarWhereWithAggregatesInput | spatial_ref_sysScalarWhereWithAggregatesInput[]
    srid?: IntWithAggregatesFilter<"spatial_ref_sys"> | number
    auth_name?: StringNullableWithAggregatesFilter<"spatial_ref_sys"> | string | null
    auth_srid?: IntNullableWithAggregatesFilter<"spatial_ref_sys"> | number | null
    srtext?: StringNullableWithAggregatesFilter<"spatial_ref_sys"> | string | null
    proj4text?: StringNullableWithAggregatesFilter<"spatial_ref_sys"> | string | null
  }

  export type wardsWhereInput = {
    AND?: wardsWhereInput | wardsWhereInput[]
    OR?: wardsWhereInput[]
    NOT?: wardsWhereInput | wardsWhereInput[]
    ward_name?: StringNullableFilter<"wards"> | string | null
    ward_code?: IntFilter<"wards"> | number
    is_coastal_area?: BoolNullableFilter<"wards"> | boolean | null
    coastal_area_type?: StringNullableFilter<"wards"> | string | null
    area_from_map?: BoolNullableFilter<"wards"> | boolean | null
    district_id?: IntNullableFilter<"wards"> | number | null
    region_id?: IntNullableFilter<"wards"> | number | null
    country_id?: IntNullableFilter<"wards"> | number | null
    general_locations_id?: IntNullableFilter<"wards"> | number | null
    countries?: XOR<CountriesNullableScalarRelationFilter, countriesWhereInput> | null
    districts?: XOR<DistrictsNullableScalarRelationFilter, districtsWhereInput> | null
    general?: XOR<GeneralNullableScalarRelationFilter, generalWhereInput> | null
    regions?: XOR<RegionsNullableScalarRelationFilter, regionsWhereInput> | null
  }

  export type wardsOrderByWithRelationInput = {
    ward_name?: SortOrderInput | SortOrder
    ward_code?: SortOrder
    is_coastal_area?: SortOrderInput | SortOrder
    coastal_area_type?: SortOrderInput | SortOrder
    area_from_map?: SortOrderInput | SortOrder
    district_id?: SortOrderInput | SortOrder
    region_id?: SortOrderInput | SortOrder
    country_id?: SortOrderInput | SortOrder
    general_locations_id?: SortOrderInput | SortOrder
    countries?: countriesOrderByWithRelationInput
    districts?: districtsOrderByWithRelationInput
    general?: generalOrderByWithRelationInput
    regions?: regionsOrderByWithRelationInput
  }

  export type wardsWhereUniqueInput = Prisma.AtLeast<{
    ward_code?: number
    AND?: wardsWhereInput | wardsWhereInput[]
    OR?: wardsWhereInput[]
    NOT?: wardsWhereInput | wardsWhereInput[]
    ward_name?: StringNullableFilter<"wards"> | string | null
    is_coastal_area?: BoolNullableFilter<"wards"> | boolean | null
    coastal_area_type?: StringNullableFilter<"wards"> | string | null
    area_from_map?: BoolNullableFilter<"wards"> | boolean | null
    district_id?: IntNullableFilter<"wards"> | number | null
    region_id?: IntNullableFilter<"wards"> | number | null
    country_id?: IntNullableFilter<"wards"> | number | null
    general_locations_id?: IntNullableFilter<"wards"> | number | null
    countries?: XOR<CountriesNullableScalarRelationFilter, countriesWhereInput> | null
    districts?: XOR<DistrictsNullableScalarRelationFilter, districtsWhereInput> | null
    general?: XOR<GeneralNullableScalarRelationFilter, generalWhereInput> | null
    regions?: XOR<RegionsNullableScalarRelationFilter, regionsWhereInput> | null
  }, "ward_code">

  export type wardsOrderByWithAggregationInput = {
    ward_name?: SortOrderInput | SortOrder
    ward_code?: SortOrder
    is_coastal_area?: SortOrderInput | SortOrder
    coastal_area_type?: SortOrderInput | SortOrder
    area_from_map?: SortOrderInput | SortOrder
    district_id?: SortOrderInput | SortOrder
    region_id?: SortOrderInput | SortOrder
    country_id?: SortOrderInput | SortOrder
    general_locations_id?: SortOrderInput | SortOrder
    _count?: wardsCountOrderByAggregateInput
    _avg?: wardsAvgOrderByAggregateInput
    _max?: wardsMaxOrderByAggregateInput
    _min?: wardsMinOrderByAggregateInput
    _sum?: wardsSumOrderByAggregateInput
  }

  export type wardsScalarWhereWithAggregatesInput = {
    AND?: wardsScalarWhereWithAggregatesInput | wardsScalarWhereWithAggregatesInput[]
    OR?: wardsScalarWhereWithAggregatesInput[]
    NOT?: wardsScalarWhereWithAggregatesInput | wardsScalarWhereWithAggregatesInput[]
    ward_name?: StringNullableWithAggregatesFilter<"wards"> | string | null
    ward_code?: IntWithAggregatesFilter<"wards"> | number
    is_coastal_area?: BoolNullableWithAggregatesFilter<"wards"> | boolean | null
    coastal_area_type?: StringNullableWithAggregatesFilter<"wards"> | string | null
    area_from_map?: BoolNullableWithAggregatesFilter<"wards"> | boolean | null
    district_id?: IntNullableWithAggregatesFilter<"wards"> | number | null
    region_id?: IntNullableWithAggregatesFilter<"wards"> | number | null
    country_id?: IntNullableWithAggregatesFilter<"wards"> | number | null
    general_locations_id?: IntNullableWithAggregatesFilter<"wards"> | number | null
  }

  export type countriesCreateInput = {
    iso: string
    name: string
    nicename: string
    iso3?: string | null
    numcode?: number | null
    phonecode: number
    districts?: districtsCreateNestedManyWithoutCountriesInput
    regions?: regionsCreateNestedManyWithoutCountriesInput
    wards?: wardsCreateNestedManyWithoutCountriesInput
  }

  export type countriesUncheckedCreateInput = {
    id?: number
    iso: string
    name: string
    nicename: string
    iso3?: string | null
    numcode?: number | null
    phonecode: number
    districts?: districtsUncheckedCreateNestedManyWithoutCountriesInput
    regions?: regionsUncheckedCreateNestedManyWithoutCountriesInput
    wards?: wardsUncheckedCreateNestedManyWithoutCountriesInput
  }

  export type countriesUpdateInput = {
    iso?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nicename?: StringFieldUpdateOperationsInput | string
    iso3?: NullableStringFieldUpdateOperationsInput | string | null
    numcode?: NullableIntFieldUpdateOperationsInput | number | null
    phonecode?: IntFieldUpdateOperationsInput | number
    districts?: districtsUpdateManyWithoutCountriesNestedInput
    regions?: regionsUpdateManyWithoutCountriesNestedInput
    wards?: wardsUpdateManyWithoutCountriesNestedInput
  }

  export type countriesUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    iso?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nicename?: StringFieldUpdateOperationsInput | string
    iso3?: NullableStringFieldUpdateOperationsInput | string | null
    numcode?: NullableIntFieldUpdateOperationsInput | number | null
    phonecode?: IntFieldUpdateOperationsInput | number
    districts?: districtsUncheckedUpdateManyWithoutCountriesNestedInput
    regions?: regionsUncheckedUpdateManyWithoutCountriesNestedInput
    wards?: wardsUncheckedUpdateManyWithoutCountriesNestedInput
  }

  export type countriesCreateManyInput = {
    id?: number
    iso: string
    name: string
    nicename: string
    iso3?: string | null
    numcode?: number | null
    phonecode: number
  }

  export type countriesUpdateManyMutationInput = {
    iso?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nicename?: StringFieldUpdateOperationsInput | string
    iso3?: NullableStringFieldUpdateOperationsInput | string | null
    numcode?: NullableIntFieldUpdateOperationsInput | number | null
    phonecode?: IntFieldUpdateOperationsInput | number
  }

  export type countriesUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    iso?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nicename?: StringFieldUpdateOperationsInput | string
    iso3?: NullableStringFieldUpdateOperationsInput | string | null
    numcode?: NullableIntFieldUpdateOperationsInput | number | null
    phonecode?: IntFieldUpdateOperationsInput | number
  }

  export type districtsCreateInput = {
    district_name?: string | null
    district_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    countries?: countriesCreateNestedOneWithoutDistrictsInput
    general?: generalCreateNestedOneWithoutDistrictsInput
    regions?: regionsCreateNestedOneWithoutDistrictsInput
    wards?: wardsCreateNestedManyWithoutDistrictsInput
  }

  export type districtsUncheckedCreateInput = {
    district_name?: string | null
    district_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    general_locations_id?: number | null
    region_id?: number | null
    country_id?: number | null
    wards?: wardsUncheckedCreateNestedManyWithoutDistrictsInput
  }

  export type districtsUpdateInput = {
    district_name?: NullableStringFieldUpdateOperationsInput | string | null
    district_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    countries?: countriesUpdateOneWithoutDistrictsNestedInput
    general?: generalUpdateOneWithoutDistrictsNestedInput
    regions?: regionsUpdateOneWithoutDistrictsNestedInput
    wards?: wardsUpdateManyWithoutDistrictsNestedInput
  }

  export type districtsUncheckedUpdateInput = {
    district_name?: NullableStringFieldUpdateOperationsInput | string | null
    district_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    wards?: wardsUncheckedUpdateManyWithoutDistrictsNestedInput
  }

  export type districtsCreateManyInput = {
    district_name?: string | null
    district_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    general_locations_id?: number | null
    region_id?: number | null
    country_id?: number | null
  }

  export type districtsUpdateManyMutationInput = {
    district_name?: NullableStringFieldUpdateOperationsInput | string | null
    district_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }

  export type districtsUncheckedUpdateManyInput = {
    district_name?: NullableStringFieldUpdateOperationsInput | string | null
    district_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type generalCreateInput = {
    country_id?: number | null
    region: string
    regioncode: number
    district: string
    districtcode: number
    ward: string
    wardcode: number
    street?: string | null
    districts?: districtsCreateNestedManyWithoutGeneralInput
    places?: placesCreateNestedManyWithoutGeneralInput
    regions?: regionsCreateNestedManyWithoutGeneralInput
    wards?: wardsCreateNestedManyWithoutGeneralInput
  }

  export type generalUncheckedCreateInput = {
    id?: number
    country_id?: number | null
    region: string
    regioncode: number
    district: string
    districtcode: number
    ward: string
    wardcode: number
    street?: string | null
    districts?: districtsUncheckedCreateNestedManyWithoutGeneralInput
    places?: placesUncheckedCreateNestedManyWithoutGeneralInput
    regions?: regionsUncheckedCreateNestedManyWithoutGeneralInput
    wards?: wardsUncheckedCreateNestedManyWithoutGeneralInput
  }

  export type generalUpdateInput = {
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    region?: StringFieldUpdateOperationsInput | string
    regioncode?: IntFieldUpdateOperationsInput | number
    district?: StringFieldUpdateOperationsInput | string
    districtcode?: IntFieldUpdateOperationsInput | number
    ward?: StringFieldUpdateOperationsInput | string
    wardcode?: IntFieldUpdateOperationsInput | number
    street?: NullableStringFieldUpdateOperationsInput | string | null
    districts?: districtsUpdateManyWithoutGeneralNestedInput
    places?: placesUpdateManyWithoutGeneralNestedInput
    regions?: regionsUpdateManyWithoutGeneralNestedInput
    wards?: wardsUpdateManyWithoutGeneralNestedInput
  }

  export type generalUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    region?: StringFieldUpdateOperationsInput | string
    regioncode?: IntFieldUpdateOperationsInput | number
    district?: StringFieldUpdateOperationsInput | string
    districtcode?: IntFieldUpdateOperationsInput | number
    ward?: StringFieldUpdateOperationsInput | string
    wardcode?: IntFieldUpdateOperationsInput | number
    street?: NullableStringFieldUpdateOperationsInput | string | null
    districts?: districtsUncheckedUpdateManyWithoutGeneralNestedInput
    places?: placesUncheckedUpdateManyWithoutGeneralNestedInput
    regions?: regionsUncheckedUpdateManyWithoutGeneralNestedInput
    wards?: wardsUncheckedUpdateManyWithoutGeneralNestedInput
  }

  export type generalCreateManyInput = {
    id?: number
    country_id?: number | null
    region: string
    regioncode: number
    district: string
    districtcode: number
    ward: string
    wardcode: number
    street?: string | null
  }

  export type generalUpdateManyMutationInput = {
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    region?: StringFieldUpdateOperationsInput | string
    regioncode?: IntFieldUpdateOperationsInput | number
    district?: StringFieldUpdateOperationsInput | string
    districtcode?: IntFieldUpdateOperationsInput | number
    ward?: StringFieldUpdateOperationsInput | string
    wardcode?: IntFieldUpdateOperationsInput | number
    street?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type generalUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    region?: StringFieldUpdateOperationsInput | string
    regioncode?: IntFieldUpdateOperationsInput | number
    district?: StringFieldUpdateOperationsInput | string
    districtcode?: IntFieldUpdateOperationsInput | number
    ward?: StringFieldUpdateOperationsInput | string
    wardcode?: IntFieldUpdateOperationsInput | number
    street?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type placesCreateInput = {
    place_name?: string | null
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    ward_id?: number | null
    district_id?: number | null
    region_id?: number | null
    country_id?: number | null
    general?: generalCreateNestedOneWithoutPlacesInput
  }

  export type placesUncheckedCreateInput = {
    id?: number
    place_name?: string | null
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    ward_id?: number | null
    district_id?: number | null
    region_id?: number | null
    country_id?: number | null
    general_locations_id?: number | null
  }

  export type placesUpdateInput = {
    place_name?: NullableStringFieldUpdateOperationsInput | string | null
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    ward_id?: NullableIntFieldUpdateOperationsInput | number | null
    district_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    general?: generalUpdateOneWithoutPlacesNestedInput
  }

  export type placesUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    place_name?: NullableStringFieldUpdateOperationsInput | string | null
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    ward_id?: NullableIntFieldUpdateOperationsInput | number | null
    district_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type placesCreateManyInput = {
    id?: number
    place_name?: string | null
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    ward_id?: number | null
    district_id?: number | null
    region_id?: number | null
    country_id?: number | null
    general_locations_id?: number | null
  }

  export type placesUpdateManyMutationInput = {
    place_name?: NullableStringFieldUpdateOperationsInput | string | null
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    ward_id?: NullableIntFieldUpdateOperationsInput | number | null
    district_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type placesUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    place_name?: NullableStringFieldUpdateOperationsInput | string | null
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    ward_id?: NullableIntFieldUpdateOperationsInput | number | null
    district_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type regionsCreateInput = {
    region_name?: string | null
    region_code: number
    is_coastal_area?: boolean | null
    area_from_map?: boolean | null
    coastal_area_type?: string | null
    districts?: districtsCreateNestedManyWithoutRegionsInput
    countries?: countriesCreateNestedOneWithoutRegionsInput
    general?: generalCreateNestedOneWithoutRegionsInput
    wards?: wardsCreateNestedManyWithoutRegionsInput
  }

  export type regionsUncheckedCreateInput = {
    region_name?: string | null
    region_code: number
    is_coastal_area?: boolean | null
    area_from_map?: boolean | null
    coastal_area_type?: string | null
    general_locations_id?: number | null
    country_id?: number | null
    districts?: districtsUncheckedCreateNestedManyWithoutRegionsInput
    wards?: wardsUncheckedCreateNestedManyWithoutRegionsInput
  }

  export type regionsUpdateInput = {
    region_name?: NullableStringFieldUpdateOperationsInput | string | null
    region_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    districts?: districtsUpdateManyWithoutRegionsNestedInput
    countries?: countriesUpdateOneWithoutRegionsNestedInput
    general?: generalUpdateOneWithoutRegionsNestedInput
    wards?: wardsUpdateManyWithoutRegionsNestedInput
  }

  export type regionsUncheckedUpdateInput = {
    region_name?: NullableStringFieldUpdateOperationsInput | string | null
    region_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    districts?: districtsUncheckedUpdateManyWithoutRegionsNestedInput
    wards?: wardsUncheckedUpdateManyWithoutRegionsNestedInput
  }

  export type regionsCreateManyInput = {
    region_name?: string | null
    region_code: number
    is_coastal_area?: boolean | null
    area_from_map?: boolean | null
    coastal_area_type?: string | null
    general_locations_id?: number | null
    country_id?: number | null
  }

  export type regionsUpdateManyMutationInput = {
    region_name?: NullableStringFieldUpdateOperationsInput | string | null
    region_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type regionsUncheckedUpdateManyInput = {
    region_name?: NullableStringFieldUpdateOperationsInput | string | null
    region_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type spatial_ref_sysCreateInput = {
    srid: number
    auth_name?: string | null
    auth_srid?: number | null
    srtext?: string | null
    proj4text?: string | null
  }

  export type spatial_ref_sysUncheckedCreateInput = {
    srid: number
    auth_name?: string | null
    auth_srid?: number | null
    srtext?: string | null
    proj4text?: string | null
  }

  export type spatial_ref_sysUpdateInput = {
    srid?: IntFieldUpdateOperationsInput | number
    auth_name?: NullableStringFieldUpdateOperationsInput | string | null
    auth_srid?: NullableIntFieldUpdateOperationsInput | number | null
    srtext?: NullableStringFieldUpdateOperationsInput | string | null
    proj4text?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type spatial_ref_sysUncheckedUpdateInput = {
    srid?: IntFieldUpdateOperationsInput | number
    auth_name?: NullableStringFieldUpdateOperationsInput | string | null
    auth_srid?: NullableIntFieldUpdateOperationsInput | number | null
    srtext?: NullableStringFieldUpdateOperationsInput | string | null
    proj4text?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type spatial_ref_sysCreateManyInput = {
    srid: number
    auth_name?: string | null
    auth_srid?: number | null
    srtext?: string | null
    proj4text?: string | null
  }

  export type spatial_ref_sysUpdateManyMutationInput = {
    srid?: IntFieldUpdateOperationsInput | number
    auth_name?: NullableStringFieldUpdateOperationsInput | string | null
    auth_srid?: NullableIntFieldUpdateOperationsInput | number | null
    srtext?: NullableStringFieldUpdateOperationsInput | string | null
    proj4text?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type spatial_ref_sysUncheckedUpdateManyInput = {
    srid?: IntFieldUpdateOperationsInput | number
    auth_name?: NullableStringFieldUpdateOperationsInput | string | null
    auth_srid?: NullableIntFieldUpdateOperationsInput | number | null
    srtext?: NullableStringFieldUpdateOperationsInput | string | null
    proj4text?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type wardsCreateInput = {
    ward_name?: string | null
    ward_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    countries?: countriesCreateNestedOneWithoutWardsInput
    districts?: districtsCreateNestedOneWithoutWardsInput
    general?: generalCreateNestedOneWithoutWardsInput
    regions?: regionsCreateNestedOneWithoutWardsInput
  }

  export type wardsUncheckedCreateInput = {
    ward_name?: string | null
    ward_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    district_id?: number | null
    region_id?: number | null
    country_id?: number | null
    general_locations_id?: number | null
  }

  export type wardsUpdateInput = {
    ward_name?: NullableStringFieldUpdateOperationsInput | string | null
    ward_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    countries?: countriesUpdateOneWithoutWardsNestedInput
    districts?: districtsUpdateOneWithoutWardsNestedInput
    general?: generalUpdateOneWithoutWardsNestedInput
    regions?: regionsUpdateOneWithoutWardsNestedInput
  }

  export type wardsUncheckedUpdateInput = {
    ward_name?: NullableStringFieldUpdateOperationsInput | string | null
    ward_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    district_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type wardsCreateManyInput = {
    ward_name?: string | null
    ward_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    district_id?: number | null
    region_id?: number | null
    country_id?: number | null
    general_locations_id?: number | null
  }

  export type wardsUpdateManyMutationInput = {
    ward_name?: NullableStringFieldUpdateOperationsInput | string | null
    ward_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }

  export type wardsUncheckedUpdateManyInput = {
    ward_name?: NullableStringFieldUpdateOperationsInput | string | null
    ward_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    district_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type DistrictsListRelationFilter = {
    every?: districtsWhereInput
    some?: districtsWhereInput
    none?: districtsWhereInput
  }

  export type RegionsListRelationFilter = {
    every?: regionsWhereInput
    some?: regionsWhereInput
    none?: regionsWhereInput
  }

  export type WardsListRelationFilter = {
    every?: wardsWhereInput
    some?: wardsWhereInput
    none?: wardsWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type districtsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type regionsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type wardsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type countriesCountOrderByAggregateInput = {
    id?: SortOrder
    iso?: SortOrder
    name?: SortOrder
    nicename?: SortOrder
    iso3?: SortOrder
    numcode?: SortOrder
    phonecode?: SortOrder
  }

  export type countriesAvgOrderByAggregateInput = {
    id?: SortOrder
    numcode?: SortOrder
    phonecode?: SortOrder
  }

  export type countriesMaxOrderByAggregateInput = {
    id?: SortOrder
    iso?: SortOrder
    name?: SortOrder
    nicename?: SortOrder
    iso3?: SortOrder
    numcode?: SortOrder
    phonecode?: SortOrder
  }

  export type countriesMinOrderByAggregateInput = {
    id?: SortOrder
    iso?: SortOrder
    name?: SortOrder
    nicename?: SortOrder
    iso3?: SortOrder
    numcode?: SortOrder
    phonecode?: SortOrder
  }

  export type countriesSumOrderByAggregateInput = {
    id?: SortOrder
    numcode?: SortOrder
    phonecode?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type BoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type CountriesNullableScalarRelationFilter = {
    is?: countriesWhereInput | null
    isNot?: countriesWhereInput | null
  }

  export type GeneralNullableScalarRelationFilter = {
    is?: generalWhereInput | null
    isNot?: generalWhereInput | null
  }

  export type RegionsNullableScalarRelationFilter = {
    is?: regionsWhereInput | null
    isNot?: regionsWhereInput | null
  }

  export type districtsCountOrderByAggregateInput = {
    district_name?: SortOrder
    district_code?: SortOrder
    is_coastal_area?: SortOrder
    coastal_area_type?: SortOrder
    area_from_map?: SortOrder
    general_locations_id?: SortOrder
    region_id?: SortOrder
    country_id?: SortOrder
  }

  export type districtsAvgOrderByAggregateInput = {
    district_code?: SortOrder
    general_locations_id?: SortOrder
    region_id?: SortOrder
    country_id?: SortOrder
  }

  export type districtsMaxOrderByAggregateInput = {
    district_name?: SortOrder
    district_code?: SortOrder
    is_coastal_area?: SortOrder
    coastal_area_type?: SortOrder
    area_from_map?: SortOrder
    general_locations_id?: SortOrder
    region_id?: SortOrder
    country_id?: SortOrder
  }

  export type districtsMinOrderByAggregateInput = {
    district_name?: SortOrder
    district_code?: SortOrder
    is_coastal_area?: SortOrder
    coastal_area_type?: SortOrder
    area_from_map?: SortOrder
    general_locations_id?: SortOrder
    region_id?: SortOrder
    country_id?: SortOrder
  }

  export type districtsSumOrderByAggregateInput = {
    district_code?: SortOrder
    general_locations_id?: SortOrder
    region_id?: SortOrder
    country_id?: SortOrder
  }

  export type BoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type PlacesListRelationFilter = {
    every?: placesWhereInput
    some?: placesWhereInput
    none?: placesWhereInput
  }

  export type placesOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type generalCountOrderByAggregateInput = {
    id?: SortOrder
    country_id?: SortOrder
    region?: SortOrder
    regioncode?: SortOrder
    district?: SortOrder
    districtcode?: SortOrder
    ward?: SortOrder
    wardcode?: SortOrder
    street?: SortOrder
  }

  export type generalAvgOrderByAggregateInput = {
    id?: SortOrder
    country_id?: SortOrder
    regioncode?: SortOrder
    districtcode?: SortOrder
    wardcode?: SortOrder
  }

  export type generalMaxOrderByAggregateInput = {
    id?: SortOrder
    country_id?: SortOrder
    region?: SortOrder
    regioncode?: SortOrder
    district?: SortOrder
    districtcode?: SortOrder
    ward?: SortOrder
    wardcode?: SortOrder
    street?: SortOrder
  }

  export type generalMinOrderByAggregateInput = {
    id?: SortOrder
    country_id?: SortOrder
    region?: SortOrder
    regioncode?: SortOrder
    district?: SortOrder
    districtcode?: SortOrder
    ward?: SortOrder
    wardcode?: SortOrder
    street?: SortOrder
  }

  export type generalSumOrderByAggregateInput = {
    id?: SortOrder
    country_id?: SortOrder
    regioncode?: SortOrder
    districtcode?: SortOrder
    wardcode?: SortOrder
  }

  export type placesCountOrderByAggregateInput = {
    id?: SortOrder
    place_name?: SortOrder
    is_coastal_area?: SortOrder
    coastal_area_type?: SortOrder
    area_from_map?: SortOrder
    ward_id?: SortOrder
    district_id?: SortOrder
    region_id?: SortOrder
    country_id?: SortOrder
    general_locations_id?: SortOrder
  }

  export type placesAvgOrderByAggregateInput = {
    id?: SortOrder
    ward_id?: SortOrder
    district_id?: SortOrder
    region_id?: SortOrder
    country_id?: SortOrder
    general_locations_id?: SortOrder
  }

  export type placesMaxOrderByAggregateInput = {
    id?: SortOrder
    place_name?: SortOrder
    is_coastal_area?: SortOrder
    coastal_area_type?: SortOrder
    area_from_map?: SortOrder
    ward_id?: SortOrder
    district_id?: SortOrder
    region_id?: SortOrder
    country_id?: SortOrder
    general_locations_id?: SortOrder
  }

  export type placesMinOrderByAggregateInput = {
    id?: SortOrder
    place_name?: SortOrder
    is_coastal_area?: SortOrder
    coastal_area_type?: SortOrder
    area_from_map?: SortOrder
    ward_id?: SortOrder
    district_id?: SortOrder
    region_id?: SortOrder
    country_id?: SortOrder
    general_locations_id?: SortOrder
  }

  export type placesSumOrderByAggregateInput = {
    id?: SortOrder
    ward_id?: SortOrder
    district_id?: SortOrder
    region_id?: SortOrder
    country_id?: SortOrder
    general_locations_id?: SortOrder
  }

  export type regionsCountOrderByAggregateInput = {
    region_name?: SortOrder
    region_code?: SortOrder
    is_coastal_area?: SortOrder
    area_from_map?: SortOrder
    coastal_area_type?: SortOrder
    general_locations_id?: SortOrder
    country_id?: SortOrder
  }

  export type regionsAvgOrderByAggregateInput = {
    region_code?: SortOrder
    general_locations_id?: SortOrder
    country_id?: SortOrder
  }

  export type regionsMaxOrderByAggregateInput = {
    region_name?: SortOrder
    region_code?: SortOrder
    is_coastal_area?: SortOrder
    area_from_map?: SortOrder
    coastal_area_type?: SortOrder
    general_locations_id?: SortOrder
    country_id?: SortOrder
  }

  export type regionsMinOrderByAggregateInput = {
    region_name?: SortOrder
    region_code?: SortOrder
    is_coastal_area?: SortOrder
    area_from_map?: SortOrder
    coastal_area_type?: SortOrder
    general_locations_id?: SortOrder
    country_id?: SortOrder
  }

  export type regionsSumOrderByAggregateInput = {
    region_code?: SortOrder
    general_locations_id?: SortOrder
    country_id?: SortOrder
  }

  export type spatial_ref_sysCountOrderByAggregateInput = {
    srid?: SortOrder
    auth_name?: SortOrder
    auth_srid?: SortOrder
    srtext?: SortOrder
    proj4text?: SortOrder
  }

  export type spatial_ref_sysAvgOrderByAggregateInput = {
    srid?: SortOrder
    auth_srid?: SortOrder
  }

  export type spatial_ref_sysMaxOrderByAggregateInput = {
    srid?: SortOrder
    auth_name?: SortOrder
    auth_srid?: SortOrder
    srtext?: SortOrder
    proj4text?: SortOrder
  }

  export type spatial_ref_sysMinOrderByAggregateInput = {
    srid?: SortOrder
    auth_name?: SortOrder
    auth_srid?: SortOrder
    srtext?: SortOrder
    proj4text?: SortOrder
  }

  export type spatial_ref_sysSumOrderByAggregateInput = {
    srid?: SortOrder
    auth_srid?: SortOrder
  }

  export type DistrictsNullableScalarRelationFilter = {
    is?: districtsWhereInput | null
    isNot?: districtsWhereInput | null
  }

  export type wardsCountOrderByAggregateInput = {
    ward_name?: SortOrder
    ward_code?: SortOrder
    is_coastal_area?: SortOrder
    coastal_area_type?: SortOrder
    area_from_map?: SortOrder
    district_id?: SortOrder
    region_id?: SortOrder
    country_id?: SortOrder
    general_locations_id?: SortOrder
  }

  export type wardsAvgOrderByAggregateInput = {
    ward_code?: SortOrder
    district_id?: SortOrder
    region_id?: SortOrder
    country_id?: SortOrder
    general_locations_id?: SortOrder
  }

  export type wardsMaxOrderByAggregateInput = {
    ward_name?: SortOrder
    ward_code?: SortOrder
    is_coastal_area?: SortOrder
    coastal_area_type?: SortOrder
    area_from_map?: SortOrder
    district_id?: SortOrder
    region_id?: SortOrder
    country_id?: SortOrder
    general_locations_id?: SortOrder
  }

  export type wardsMinOrderByAggregateInput = {
    ward_name?: SortOrder
    ward_code?: SortOrder
    is_coastal_area?: SortOrder
    coastal_area_type?: SortOrder
    area_from_map?: SortOrder
    district_id?: SortOrder
    region_id?: SortOrder
    country_id?: SortOrder
    general_locations_id?: SortOrder
  }

  export type wardsSumOrderByAggregateInput = {
    ward_code?: SortOrder
    district_id?: SortOrder
    region_id?: SortOrder
    country_id?: SortOrder
    general_locations_id?: SortOrder
  }

  export type districtsCreateNestedManyWithoutCountriesInput = {
    create?: XOR<districtsCreateWithoutCountriesInput, districtsUncheckedCreateWithoutCountriesInput> | districtsCreateWithoutCountriesInput[] | districtsUncheckedCreateWithoutCountriesInput[]
    connectOrCreate?: districtsCreateOrConnectWithoutCountriesInput | districtsCreateOrConnectWithoutCountriesInput[]
    createMany?: districtsCreateManyCountriesInputEnvelope
    connect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
  }

  export type regionsCreateNestedManyWithoutCountriesInput = {
    create?: XOR<regionsCreateWithoutCountriesInput, regionsUncheckedCreateWithoutCountriesInput> | regionsCreateWithoutCountriesInput[] | regionsUncheckedCreateWithoutCountriesInput[]
    connectOrCreate?: regionsCreateOrConnectWithoutCountriesInput | regionsCreateOrConnectWithoutCountriesInput[]
    createMany?: regionsCreateManyCountriesInputEnvelope
    connect?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
  }

  export type wardsCreateNestedManyWithoutCountriesInput = {
    create?: XOR<wardsCreateWithoutCountriesInput, wardsUncheckedCreateWithoutCountriesInput> | wardsCreateWithoutCountriesInput[] | wardsUncheckedCreateWithoutCountriesInput[]
    connectOrCreate?: wardsCreateOrConnectWithoutCountriesInput | wardsCreateOrConnectWithoutCountriesInput[]
    createMany?: wardsCreateManyCountriesInputEnvelope
    connect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
  }

  export type districtsUncheckedCreateNestedManyWithoutCountriesInput = {
    create?: XOR<districtsCreateWithoutCountriesInput, districtsUncheckedCreateWithoutCountriesInput> | districtsCreateWithoutCountriesInput[] | districtsUncheckedCreateWithoutCountriesInput[]
    connectOrCreate?: districtsCreateOrConnectWithoutCountriesInput | districtsCreateOrConnectWithoutCountriesInput[]
    createMany?: districtsCreateManyCountriesInputEnvelope
    connect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
  }

  export type regionsUncheckedCreateNestedManyWithoutCountriesInput = {
    create?: XOR<regionsCreateWithoutCountriesInput, regionsUncheckedCreateWithoutCountriesInput> | regionsCreateWithoutCountriesInput[] | regionsUncheckedCreateWithoutCountriesInput[]
    connectOrCreate?: regionsCreateOrConnectWithoutCountriesInput | regionsCreateOrConnectWithoutCountriesInput[]
    createMany?: regionsCreateManyCountriesInputEnvelope
    connect?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
  }

  export type wardsUncheckedCreateNestedManyWithoutCountriesInput = {
    create?: XOR<wardsCreateWithoutCountriesInput, wardsUncheckedCreateWithoutCountriesInput> | wardsCreateWithoutCountriesInput[] | wardsUncheckedCreateWithoutCountriesInput[]
    connectOrCreate?: wardsCreateOrConnectWithoutCountriesInput | wardsCreateOrConnectWithoutCountriesInput[]
    createMany?: wardsCreateManyCountriesInputEnvelope
    connect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type districtsUpdateManyWithoutCountriesNestedInput = {
    create?: XOR<districtsCreateWithoutCountriesInput, districtsUncheckedCreateWithoutCountriesInput> | districtsCreateWithoutCountriesInput[] | districtsUncheckedCreateWithoutCountriesInput[]
    connectOrCreate?: districtsCreateOrConnectWithoutCountriesInput | districtsCreateOrConnectWithoutCountriesInput[]
    upsert?: districtsUpsertWithWhereUniqueWithoutCountriesInput | districtsUpsertWithWhereUniqueWithoutCountriesInput[]
    createMany?: districtsCreateManyCountriesInputEnvelope
    set?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    disconnect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    delete?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    connect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    update?: districtsUpdateWithWhereUniqueWithoutCountriesInput | districtsUpdateWithWhereUniqueWithoutCountriesInput[]
    updateMany?: districtsUpdateManyWithWhereWithoutCountriesInput | districtsUpdateManyWithWhereWithoutCountriesInput[]
    deleteMany?: districtsScalarWhereInput | districtsScalarWhereInput[]
  }

  export type regionsUpdateManyWithoutCountriesNestedInput = {
    create?: XOR<regionsCreateWithoutCountriesInput, regionsUncheckedCreateWithoutCountriesInput> | regionsCreateWithoutCountriesInput[] | regionsUncheckedCreateWithoutCountriesInput[]
    connectOrCreate?: regionsCreateOrConnectWithoutCountriesInput | regionsCreateOrConnectWithoutCountriesInput[]
    upsert?: regionsUpsertWithWhereUniqueWithoutCountriesInput | regionsUpsertWithWhereUniqueWithoutCountriesInput[]
    createMany?: regionsCreateManyCountriesInputEnvelope
    set?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
    disconnect?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
    delete?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
    connect?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
    update?: regionsUpdateWithWhereUniqueWithoutCountriesInput | regionsUpdateWithWhereUniqueWithoutCountriesInput[]
    updateMany?: regionsUpdateManyWithWhereWithoutCountriesInput | regionsUpdateManyWithWhereWithoutCountriesInput[]
    deleteMany?: regionsScalarWhereInput | regionsScalarWhereInput[]
  }

  export type wardsUpdateManyWithoutCountriesNestedInput = {
    create?: XOR<wardsCreateWithoutCountriesInput, wardsUncheckedCreateWithoutCountriesInput> | wardsCreateWithoutCountriesInput[] | wardsUncheckedCreateWithoutCountriesInput[]
    connectOrCreate?: wardsCreateOrConnectWithoutCountriesInput | wardsCreateOrConnectWithoutCountriesInput[]
    upsert?: wardsUpsertWithWhereUniqueWithoutCountriesInput | wardsUpsertWithWhereUniqueWithoutCountriesInput[]
    createMany?: wardsCreateManyCountriesInputEnvelope
    set?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    disconnect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    delete?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    connect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    update?: wardsUpdateWithWhereUniqueWithoutCountriesInput | wardsUpdateWithWhereUniqueWithoutCountriesInput[]
    updateMany?: wardsUpdateManyWithWhereWithoutCountriesInput | wardsUpdateManyWithWhereWithoutCountriesInput[]
    deleteMany?: wardsScalarWhereInput | wardsScalarWhereInput[]
  }

  export type districtsUncheckedUpdateManyWithoutCountriesNestedInput = {
    create?: XOR<districtsCreateWithoutCountriesInput, districtsUncheckedCreateWithoutCountriesInput> | districtsCreateWithoutCountriesInput[] | districtsUncheckedCreateWithoutCountriesInput[]
    connectOrCreate?: districtsCreateOrConnectWithoutCountriesInput | districtsCreateOrConnectWithoutCountriesInput[]
    upsert?: districtsUpsertWithWhereUniqueWithoutCountriesInput | districtsUpsertWithWhereUniqueWithoutCountriesInput[]
    createMany?: districtsCreateManyCountriesInputEnvelope
    set?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    disconnect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    delete?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    connect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    update?: districtsUpdateWithWhereUniqueWithoutCountriesInput | districtsUpdateWithWhereUniqueWithoutCountriesInput[]
    updateMany?: districtsUpdateManyWithWhereWithoutCountriesInput | districtsUpdateManyWithWhereWithoutCountriesInput[]
    deleteMany?: districtsScalarWhereInput | districtsScalarWhereInput[]
  }

  export type regionsUncheckedUpdateManyWithoutCountriesNestedInput = {
    create?: XOR<regionsCreateWithoutCountriesInput, regionsUncheckedCreateWithoutCountriesInput> | regionsCreateWithoutCountriesInput[] | regionsUncheckedCreateWithoutCountriesInput[]
    connectOrCreate?: regionsCreateOrConnectWithoutCountriesInput | regionsCreateOrConnectWithoutCountriesInput[]
    upsert?: regionsUpsertWithWhereUniqueWithoutCountriesInput | regionsUpsertWithWhereUniqueWithoutCountriesInput[]
    createMany?: regionsCreateManyCountriesInputEnvelope
    set?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
    disconnect?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
    delete?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
    connect?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
    update?: regionsUpdateWithWhereUniqueWithoutCountriesInput | regionsUpdateWithWhereUniqueWithoutCountriesInput[]
    updateMany?: regionsUpdateManyWithWhereWithoutCountriesInput | regionsUpdateManyWithWhereWithoutCountriesInput[]
    deleteMany?: regionsScalarWhereInput | regionsScalarWhereInput[]
  }

  export type wardsUncheckedUpdateManyWithoutCountriesNestedInput = {
    create?: XOR<wardsCreateWithoutCountriesInput, wardsUncheckedCreateWithoutCountriesInput> | wardsCreateWithoutCountriesInput[] | wardsUncheckedCreateWithoutCountriesInput[]
    connectOrCreate?: wardsCreateOrConnectWithoutCountriesInput | wardsCreateOrConnectWithoutCountriesInput[]
    upsert?: wardsUpsertWithWhereUniqueWithoutCountriesInput | wardsUpsertWithWhereUniqueWithoutCountriesInput[]
    createMany?: wardsCreateManyCountriesInputEnvelope
    set?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    disconnect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    delete?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    connect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    update?: wardsUpdateWithWhereUniqueWithoutCountriesInput | wardsUpdateWithWhereUniqueWithoutCountriesInput[]
    updateMany?: wardsUpdateManyWithWhereWithoutCountriesInput | wardsUpdateManyWithWhereWithoutCountriesInput[]
    deleteMany?: wardsScalarWhereInput | wardsScalarWhereInput[]
  }

  export type countriesCreateNestedOneWithoutDistrictsInput = {
    create?: XOR<countriesCreateWithoutDistrictsInput, countriesUncheckedCreateWithoutDistrictsInput>
    connectOrCreate?: countriesCreateOrConnectWithoutDistrictsInput
    connect?: countriesWhereUniqueInput
  }

  export type generalCreateNestedOneWithoutDistrictsInput = {
    create?: XOR<generalCreateWithoutDistrictsInput, generalUncheckedCreateWithoutDistrictsInput>
    connectOrCreate?: generalCreateOrConnectWithoutDistrictsInput
    connect?: generalWhereUniqueInput
  }

  export type regionsCreateNestedOneWithoutDistrictsInput = {
    create?: XOR<regionsCreateWithoutDistrictsInput, regionsUncheckedCreateWithoutDistrictsInput>
    connectOrCreate?: regionsCreateOrConnectWithoutDistrictsInput
    connect?: regionsWhereUniqueInput
  }

  export type wardsCreateNestedManyWithoutDistrictsInput = {
    create?: XOR<wardsCreateWithoutDistrictsInput, wardsUncheckedCreateWithoutDistrictsInput> | wardsCreateWithoutDistrictsInput[] | wardsUncheckedCreateWithoutDistrictsInput[]
    connectOrCreate?: wardsCreateOrConnectWithoutDistrictsInput | wardsCreateOrConnectWithoutDistrictsInput[]
    createMany?: wardsCreateManyDistrictsInputEnvelope
    connect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
  }

  export type wardsUncheckedCreateNestedManyWithoutDistrictsInput = {
    create?: XOR<wardsCreateWithoutDistrictsInput, wardsUncheckedCreateWithoutDistrictsInput> | wardsCreateWithoutDistrictsInput[] | wardsUncheckedCreateWithoutDistrictsInput[]
    connectOrCreate?: wardsCreateOrConnectWithoutDistrictsInput | wardsCreateOrConnectWithoutDistrictsInput[]
    createMany?: wardsCreateManyDistrictsInputEnvelope
    connect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
  }

  export type NullableBoolFieldUpdateOperationsInput = {
    set?: boolean | null
  }

  export type countriesUpdateOneWithoutDistrictsNestedInput = {
    create?: XOR<countriesCreateWithoutDistrictsInput, countriesUncheckedCreateWithoutDistrictsInput>
    connectOrCreate?: countriesCreateOrConnectWithoutDistrictsInput
    upsert?: countriesUpsertWithoutDistrictsInput
    disconnect?: countriesWhereInput | boolean
    delete?: countriesWhereInput | boolean
    connect?: countriesWhereUniqueInput
    update?: XOR<XOR<countriesUpdateToOneWithWhereWithoutDistrictsInput, countriesUpdateWithoutDistrictsInput>, countriesUncheckedUpdateWithoutDistrictsInput>
  }

  export type generalUpdateOneWithoutDistrictsNestedInput = {
    create?: XOR<generalCreateWithoutDistrictsInput, generalUncheckedCreateWithoutDistrictsInput>
    connectOrCreate?: generalCreateOrConnectWithoutDistrictsInput
    upsert?: generalUpsertWithoutDistrictsInput
    disconnect?: generalWhereInput | boolean
    delete?: generalWhereInput | boolean
    connect?: generalWhereUniqueInput
    update?: XOR<XOR<generalUpdateToOneWithWhereWithoutDistrictsInput, generalUpdateWithoutDistrictsInput>, generalUncheckedUpdateWithoutDistrictsInput>
  }

  export type regionsUpdateOneWithoutDistrictsNestedInput = {
    create?: XOR<regionsCreateWithoutDistrictsInput, regionsUncheckedCreateWithoutDistrictsInput>
    connectOrCreate?: regionsCreateOrConnectWithoutDistrictsInput
    upsert?: regionsUpsertWithoutDistrictsInput
    disconnect?: regionsWhereInput | boolean
    delete?: regionsWhereInput | boolean
    connect?: regionsWhereUniqueInput
    update?: XOR<XOR<regionsUpdateToOneWithWhereWithoutDistrictsInput, regionsUpdateWithoutDistrictsInput>, regionsUncheckedUpdateWithoutDistrictsInput>
  }

  export type wardsUpdateManyWithoutDistrictsNestedInput = {
    create?: XOR<wardsCreateWithoutDistrictsInput, wardsUncheckedCreateWithoutDistrictsInput> | wardsCreateWithoutDistrictsInput[] | wardsUncheckedCreateWithoutDistrictsInput[]
    connectOrCreate?: wardsCreateOrConnectWithoutDistrictsInput | wardsCreateOrConnectWithoutDistrictsInput[]
    upsert?: wardsUpsertWithWhereUniqueWithoutDistrictsInput | wardsUpsertWithWhereUniqueWithoutDistrictsInput[]
    createMany?: wardsCreateManyDistrictsInputEnvelope
    set?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    disconnect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    delete?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    connect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    update?: wardsUpdateWithWhereUniqueWithoutDistrictsInput | wardsUpdateWithWhereUniqueWithoutDistrictsInput[]
    updateMany?: wardsUpdateManyWithWhereWithoutDistrictsInput | wardsUpdateManyWithWhereWithoutDistrictsInput[]
    deleteMany?: wardsScalarWhereInput | wardsScalarWhereInput[]
  }

  export type wardsUncheckedUpdateManyWithoutDistrictsNestedInput = {
    create?: XOR<wardsCreateWithoutDistrictsInput, wardsUncheckedCreateWithoutDistrictsInput> | wardsCreateWithoutDistrictsInput[] | wardsUncheckedCreateWithoutDistrictsInput[]
    connectOrCreate?: wardsCreateOrConnectWithoutDistrictsInput | wardsCreateOrConnectWithoutDistrictsInput[]
    upsert?: wardsUpsertWithWhereUniqueWithoutDistrictsInput | wardsUpsertWithWhereUniqueWithoutDistrictsInput[]
    createMany?: wardsCreateManyDistrictsInputEnvelope
    set?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    disconnect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    delete?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    connect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    update?: wardsUpdateWithWhereUniqueWithoutDistrictsInput | wardsUpdateWithWhereUniqueWithoutDistrictsInput[]
    updateMany?: wardsUpdateManyWithWhereWithoutDistrictsInput | wardsUpdateManyWithWhereWithoutDistrictsInput[]
    deleteMany?: wardsScalarWhereInput | wardsScalarWhereInput[]
  }

  export type districtsCreateNestedManyWithoutGeneralInput = {
    create?: XOR<districtsCreateWithoutGeneralInput, districtsUncheckedCreateWithoutGeneralInput> | districtsCreateWithoutGeneralInput[] | districtsUncheckedCreateWithoutGeneralInput[]
    connectOrCreate?: districtsCreateOrConnectWithoutGeneralInput | districtsCreateOrConnectWithoutGeneralInput[]
    createMany?: districtsCreateManyGeneralInputEnvelope
    connect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
  }

  export type placesCreateNestedManyWithoutGeneralInput = {
    create?: XOR<placesCreateWithoutGeneralInput, placesUncheckedCreateWithoutGeneralInput> | placesCreateWithoutGeneralInput[] | placesUncheckedCreateWithoutGeneralInput[]
    connectOrCreate?: placesCreateOrConnectWithoutGeneralInput | placesCreateOrConnectWithoutGeneralInput[]
    createMany?: placesCreateManyGeneralInputEnvelope
    connect?: placesWhereUniqueInput | placesWhereUniqueInput[]
  }

  export type regionsCreateNestedManyWithoutGeneralInput = {
    create?: XOR<regionsCreateWithoutGeneralInput, regionsUncheckedCreateWithoutGeneralInput> | regionsCreateWithoutGeneralInput[] | regionsUncheckedCreateWithoutGeneralInput[]
    connectOrCreate?: regionsCreateOrConnectWithoutGeneralInput | regionsCreateOrConnectWithoutGeneralInput[]
    createMany?: regionsCreateManyGeneralInputEnvelope
    connect?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
  }

  export type wardsCreateNestedManyWithoutGeneralInput = {
    create?: XOR<wardsCreateWithoutGeneralInput, wardsUncheckedCreateWithoutGeneralInput> | wardsCreateWithoutGeneralInput[] | wardsUncheckedCreateWithoutGeneralInput[]
    connectOrCreate?: wardsCreateOrConnectWithoutGeneralInput | wardsCreateOrConnectWithoutGeneralInput[]
    createMany?: wardsCreateManyGeneralInputEnvelope
    connect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
  }

  export type districtsUncheckedCreateNestedManyWithoutGeneralInput = {
    create?: XOR<districtsCreateWithoutGeneralInput, districtsUncheckedCreateWithoutGeneralInput> | districtsCreateWithoutGeneralInput[] | districtsUncheckedCreateWithoutGeneralInput[]
    connectOrCreate?: districtsCreateOrConnectWithoutGeneralInput | districtsCreateOrConnectWithoutGeneralInput[]
    createMany?: districtsCreateManyGeneralInputEnvelope
    connect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
  }

  export type placesUncheckedCreateNestedManyWithoutGeneralInput = {
    create?: XOR<placesCreateWithoutGeneralInput, placesUncheckedCreateWithoutGeneralInput> | placesCreateWithoutGeneralInput[] | placesUncheckedCreateWithoutGeneralInput[]
    connectOrCreate?: placesCreateOrConnectWithoutGeneralInput | placesCreateOrConnectWithoutGeneralInput[]
    createMany?: placesCreateManyGeneralInputEnvelope
    connect?: placesWhereUniqueInput | placesWhereUniqueInput[]
  }

  export type regionsUncheckedCreateNestedManyWithoutGeneralInput = {
    create?: XOR<regionsCreateWithoutGeneralInput, regionsUncheckedCreateWithoutGeneralInput> | regionsCreateWithoutGeneralInput[] | regionsUncheckedCreateWithoutGeneralInput[]
    connectOrCreate?: regionsCreateOrConnectWithoutGeneralInput | regionsCreateOrConnectWithoutGeneralInput[]
    createMany?: regionsCreateManyGeneralInputEnvelope
    connect?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
  }

  export type wardsUncheckedCreateNestedManyWithoutGeneralInput = {
    create?: XOR<wardsCreateWithoutGeneralInput, wardsUncheckedCreateWithoutGeneralInput> | wardsCreateWithoutGeneralInput[] | wardsUncheckedCreateWithoutGeneralInput[]
    connectOrCreate?: wardsCreateOrConnectWithoutGeneralInput | wardsCreateOrConnectWithoutGeneralInput[]
    createMany?: wardsCreateManyGeneralInputEnvelope
    connect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
  }

  export type districtsUpdateManyWithoutGeneralNestedInput = {
    create?: XOR<districtsCreateWithoutGeneralInput, districtsUncheckedCreateWithoutGeneralInput> | districtsCreateWithoutGeneralInput[] | districtsUncheckedCreateWithoutGeneralInput[]
    connectOrCreate?: districtsCreateOrConnectWithoutGeneralInput | districtsCreateOrConnectWithoutGeneralInput[]
    upsert?: districtsUpsertWithWhereUniqueWithoutGeneralInput | districtsUpsertWithWhereUniqueWithoutGeneralInput[]
    createMany?: districtsCreateManyGeneralInputEnvelope
    set?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    disconnect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    delete?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    connect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    update?: districtsUpdateWithWhereUniqueWithoutGeneralInput | districtsUpdateWithWhereUniqueWithoutGeneralInput[]
    updateMany?: districtsUpdateManyWithWhereWithoutGeneralInput | districtsUpdateManyWithWhereWithoutGeneralInput[]
    deleteMany?: districtsScalarWhereInput | districtsScalarWhereInput[]
  }

  export type placesUpdateManyWithoutGeneralNestedInput = {
    create?: XOR<placesCreateWithoutGeneralInput, placesUncheckedCreateWithoutGeneralInput> | placesCreateWithoutGeneralInput[] | placesUncheckedCreateWithoutGeneralInput[]
    connectOrCreate?: placesCreateOrConnectWithoutGeneralInput | placesCreateOrConnectWithoutGeneralInput[]
    upsert?: placesUpsertWithWhereUniqueWithoutGeneralInput | placesUpsertWithWhereUniqueWithoutGeneralInput[]
    createMany?: placesCreateManyGeneralInputEnvelope
    set?: placesWhereUniqueInput | placesWhereUniqueInput[]
    disconnect?: placesWhereUniqueInput | placesWhereUniqueInput[]
    delete?: placesWhereUniqueInput | placesWhereUniqueInput[]
    connect?: placesWhereUniqueInput | placesWhereUniqueInput[]
    update?: placesUpdateWithWhereUniqueWithoutGeneralInput | placesUpdateWithWhereUniqueWithoutGeneralInput[]
    updateMany?: placesUpdateManyWithWhereWithoutGeneralInput | placesUpdateManyWithWhereWithoutGeneralInput[]
    deleteMany?: placesScalarWhereInput | placesScalarWhereInput[]
  }

  export type regionsUpdateManyWithoutGeneralNestedInput = {
    create?: XOR<regionsCreateWithoutGeneralInput, regionsUncheckedCreateWithoutGeneralInput> | regionsCreateWithoutGeneralInput[] | regionsUncheckedCreateWithoutGeneralInput[]
    connectOrCreate?: regionsCreateOrConnectWithoutGeneralInput | regionsCreateOrConnectWithoutGeneralInput[]
    upsert?: regionsUpsertWithWhereUniqueWithoutGeneralInput | regionsUpsertWithWhereUniqueWithoutGeneralInput[]
    createMany?: regionsCreateManyGeneralInputEnvelope
    set?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
    disconnect?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
    delete?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
    connect?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
    update?: regionsUpdateWithWhereUniqueWithoutGeneralInput | regionsUpdateWithWhereUniqueWithoutGeneralInput[]
    updateMany?: regionsUpdateManyWithWhereWithoutGeneralInput | regionsUpdateManyWithWhereWithoutGeneralInput[]
    deleteMany?: regionsScalarWhereInput | regionsScalarWhereInput[]
  }

  export type wardsUpdateManyWithoutGeneralNestedInput = {
    create?: XOR<wardsCreateWithoutGeneralInput, wardsUncheckedCreateWithoutGeneralInput> | wardsCreateWithoutGeneralInput[] | wardsUncheckedCreateWithoutGeneralInput[]
    connectOrCreate?: wardsCreateOrConnectWithoutGeneralInput | wardsCreateOrConnectWithoutGeneralInput[]
    upsert?: wardsUpsertWithWhereUniqueWithoutGeneralInput | wardsUpsertWithWhereUniqueWithoutGeneralInput[]
    createMany?: wardsCreateManyGeneralInputEnvelope
    set?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    disconnect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    delete?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    connect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    update?: wardsUpdateWithWhereUniqueWithoutGeneralInput | wardsUpdateWithWhereUniqueWithoutGeneralInput[]
    updateMany?: wardsUpdateManyWithWhereWithoutGeneralInput | wardsUpdateManyWithWhereWithoutGeneralInput[]
    deleteMany?: wardsScalarWhereInput | wardsScalarWhereInput[]
  }

  export type districtsUncheckedUpdateManyWithoutGeneralNestedInput = {
    create?: XOR<districtsCreateWithoutGeneralInput, districtsUncheckedCreateWithoutGeneralInput> | districtsCreateWithoutGeneralInput[] | districtsUncheckedCreateWithoutGeneralInput[]
    connectOrCreate?: districtsCreateOrConnectWithoutGeneralInput | districtsCreateOrConnectWithoutGeneralInput[]
    upsert?: districtsUpsertWithWhereUniqueWithoutGeneralInput | districtsUpsertWithWhereUniqueWithoutGeneralInput[]
    createMany?: districtsCreateManyGeneralInputEnvelope
    set?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    disconnect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    delete?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    connect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    update?: districtsUpdateWithWhereUniqueWithoutGeneralInput | districtsUpdateWithWhereUniqueWithoutGeneralInput[]
    updateMany?: districtsUpdateManyWithWhereWithoutGeneralInput | districtsUpdateManyWithWhereWithoutGeneralInput[]
    deleteMany?: districtsScalarWhereInput | districtsScalarWhereInput[]
  }

  export type placesUncheckedUpdateManyWithoutGeneralNestedInput = {
    create?: XOR<placesCreateWithoutGeneralInput, placesUncheckedCreateWithoutGeneralInput> | placesCreateWithoutGeneralInput[] | placesUncheckedCreateWithoutGeneralInput[]
    connectOrCreate?: placesCreateOrConnectWithoutGeneralInput | placesCreateOrConnectWithoutGeneralInput[]
    upsert?: placesUpsertWithWhereUniqueWithoutGeneralInput | placesUpsertWithWhereUniqueWithoutGeneralInput[]
    createMany?: placesCreateManyGeneralInputEnvelope
    set?: placesWhereUniqueInput | placesWhereUniqueInput[]
    disconnect?: placesWhereUniqueInput | placesWhereUniqueInput[]
    delete?: placesWhereUniqueInput | placesWhereUniqueInput[]
    connect?: placesWhereUniqueInput | placesWhereUniqueInput[]
    update?: placesUpdateWithWhereUniqueWithoutGeneralInput | placesUpdateWithWhereUniqueWithoutGeneralInput[]
    updateMany?: placesUpdateManyWithWhereWithoutGeneralInput | placesUpdateManyWithWhereWithoutGeneralInput[]
    deleteMany?: placesScalarWhereInput | placesScalarWhereInput[]
  }

  export type regionsUncheckedUpdateManyWithoutGeneralNestedInput = {
    create?: XOR<regionsCreateWithoutGeneralInput, regionsUncheckedCreateWithoutGeneralInput> | regionsCreateWithoutGeneralInput[] | regionsUncheckedCreateWithoutGeneralInput[]
    connectOrCreate?: regionsCreateOrConnectWithoutGeneralInput | regionsCreateOrConnectWithoutGeneralInput[]
    upsert?: regionsUpsertWithWhereUniqueWithoutGeneralInput | regionsUpsertWithWhereUniqueWithoutGeneralInput[]
    createMany?: regionsCreateManyGeneralInputEnvelope
    set?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
    disconnect?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
    delete?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
    connect?: regionsWhereUniqueInput | regionsWhereUniqueInput[]
    update?: regionsUpdateWithWhereUniqueWithoutGeneralInput | regionsUpdateWithWhereUniqueWithoutGeneralInput[]
    updateMany?: regionsUpdateManyWithWhereWithoutGeneralInput | regionsUpdateManyWithWhereWithoutGeneralInput[]
    deleteMany?: regionsScalarWhereInput | regionsScalarWhereInput[]
  }

  export type wardsUncheckedUpdateManyWithoutGeneralNestedInput = {
    create?: XOR<wardsCreateWithoutGeneralInput, wardsUncheckedCreateWithoutGeneralInput> | wardsCreateWithoutGeneralInput[] | wardsUncheckedCreateWithoutGeneralInput[]
    connectOrCreate?: wardsCreateOrConnectWithoutGeneralInput | wardsCreateOrConnectWithoutGeneralInput[]
    upsert?: wardsUpsertWithWhereUniqueWithoutGeneralInput | wardsUpsertWithWhereUniqueWithoutGeneralInput[]
    createMany?: wardsCreateManyGeneralInputEnvelope
    set?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    disconnect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    delete?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    connect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    update?: wardsUpdateWithWhereUniqueWithoutGeneralInput | wardsUpdateWithWhereUniqueWithoutGeneralInput[]
    updateMany?: wardsUpdateManyWithWhereWithoutGeneralInput | wardsUpdateManyWithWhereWithoutGeneralInput[]
    deleteMany?: wardsScalarWhereInput | wardsScalarWhereInput[]
  }

  export type generalCreateNestedOneWithoutPlacesInput = {
    create?: XOR<generalCreateWithoutPlacesInput, generalUncheckedCreateWithoutPlacesInput>
    connectOrCreate?: generalCreateOrConnectWithoutPlacesInput
    connect?: generalWhereUniqueInput
  }

  export type generalUpdateOneWithoutPlacesNestedInput = {
    create?: XOR<generalCreateWithoutPlacesInput, generalUncheckedCreateWithoutPlacesInput>
    connectOrCreate?: generalCreateOrConnectWithoutPlacesInput
    upsert?: generalUpsertWithoutPlacesInput
    disconnect?: generalWhereInput | boolean
    delete?: generalWhereInput | boolean
    connect?: generalWhereUniqueInput
    update?: XOR<XOR<generalUpdateToOneWithWhereWithoutPlacesInput, generalUpdateWithoutPlacesInput>, generalUncheckedUpdateWithoutPlacesInput>
  }

  export type districtsCreateNestedManyWithoutRegionsInput = {
    create?: XOR<districtsCreateWithoutRegionsInput, districtsUncheckedCreateWithoutRegionsInput> | districtsCreateWithoutRegionsInput[] | districtsUncheckedCreateWithoutRegionsInput[]
    connectOrCreate?: districtsCreateOrConnectWithoutRegionsInput | districtsCreateOrConnectWithoutRegionsInput[]
    createMany?: districtsCreateManyRegionsInputEnvelope
    connect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
  }

  export type countriesCreateNestedOneWithoutRegionsInput = {
    create?: XOR<countriesCreateWithoutRegionsInput, countriesUncheckedCreateWithoutRegionsInput>
    connectOrCreate?: countriesCreateOrConnectWithoutRegionsInput
    connect?: countriesWhereUniqueInput
  }

  export type generalCreateNestedOneWithoutRegionsInput = {
    create?: XOR<generalCreateWithoutRegionsInput, generalUncheckedCreateWithoutRegionsInput>
    connectOrCreate?: generalCreateOrConnectWithoutRegionsInput
    connect?: generalWhereUniqueInput
  }

  export type wardsCreateNestedManyWithoutRegionsInput = {
    create?: XOR<wardsCreateWithoutRegionsInput, wardsUncheckedCreateWithoutRegionsInput> | wardsCreateWithoutRegionsInput[] | wardsUncheckedCreateWithoutRegionsInput[]
    connectOrCreate?: wardsCreateOrConnectWithoutRegionsInput | wardsCreateOrConnectWithoutRegionsInput[]
    createMany?: wardsCreateManyRegionsInputEnvelope
    connect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
  }

  export type districtsUncheckedCreateNestedManyWithoutRegionsInput = {
    create?: XOR<districtsCreateWithoutRegionsInput, districtsUncheckedCreateWithoutRegionsInput> | districtsCreateWithoutRegionsInput[] | districtsUncheckedCreateWithoutRegionsInput[]
    connectOrCreate?: districtsCreateOrConnectWithoutRegionsInput | districtsCreateOrConnectWithoutRegionsInput[]
    createMany?: districtsCreateManyRegionsInputEnvelope
    connect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
  }

  export type wardsUncheckedCreateNestedManyWithoutRegionsInput = {
    create?: XOR<wardsCreateWithoutRegionsInput, wardsUncheckedCreateWithoutRegionsInput> | wardsCreateWithoutRegionsInput[] | wardsUncheckedCreateWithoutRegionsInput[]
    connectOrCreate?: wardsCreateOrConnectWithoutRegionsInput | wardsCreateOrConnectWithoutRegionsInput[]
    createMany?: wardsCreateManyRegionsInputEnvelope
    connect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
  }

  export type districtsUpdateManyWithoutRegionsNestedInput = {
    create?: XOR<districtsCreateWithoutRegionsInput, districtsUncheckedCreateWithoutRegionsInput> | districtsCreateWithoutRegionsInput[] | districtsUncheckedCreateWithoutRegionsInput[]
    connectOrCreate?: districtsCreateOrConnectWithoutRegionsInput | districtsCreateOrConnectWithoutRegionsInput[]
    upsert?: districtsUpsertWithWhereUniqueWithoutRegionsInput | districtsUpsertWithWhereUniqueWithoutRegionsInput[]
    createMany?: districtsCreateManyRegionsInputEnvelope
    set?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    disconnect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    delete?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    connect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    update?: districtsUpdateWithWhereUniqueWithoutRegionsInput | districtsUpdateWithWhereUniqueWithoutRegionsInput[]
    updateMany?: districtsUpdateManyWithWhereWithoutRegionsInput | districtsUpdateManyWithWhereWithoutRegionsInput[]
    deleteMany?: districtsScalarWhereInput | districtsScalarWhereInput[]
  }

  export type countriesUpdateOneWithoutRegionsNestedInput = {
    create?: XOR<countriesCreateWithoutRegionsInput, countriesUncheckedCreateWithoutRegionsInput>
    connectOrCreate?: countriesCreateOrConnectWithoutRegionsInput
    upsert?: countriesUpsertWithoutRegionsInput
    disconnect?: countriesWhereInput | boolean
    delete?: countriesWhereInput | boolean
    connect?: countriesWhereUniqueInput
    update?: XOR<XOR<countriesUpdateToOneWithWhereWithoutRegionsInput, countriesUpdateWithoutRegionsInput>, countriesUncheckedUpdateWithoutRegionsInput>
  }

  export type generalUpdateOneWithoutRegionsNestedInput = {
    create?: XOR<generalCreateWithoutRegionsInput, generalUncheckedCreateWithoutRegionsInput>
    connectOrCreate?: generalCreateOrConnectWithoutRegionsInput
    upsert?: generalUpsertWithoutRegionsInput
    disconnect?: generalWhereInput | boolean
    delete?: generalWhereInput | boolean
    connect?: generalWhereUniqueInput
    update?: XOR<XOR<generalUpdateToOneWithWhereWithoutRegionsInput, generalUpdateWithoutRegionsInput>, generalUncheckedUpdateWithoutRegionsInput>
  }

  export type wardsUpdateManyWithoutRegionsNestedInput = {
    create?: XOR<wardsCreateWithoutRegionsInput, wardsUncheckedCreateWithoutRegionsInput> | wardsCreateWithoutRegionsInput[] | wardsUncheckedCreateWithoutRegionsInput[]
    connectOrCreate?: wardsCreateOrConnectWithoutRegionsInput | wardsCreateOrConnectWithoutRegionsInput[]
    upsert?: wardsUpsertWithWhereUniqueWithoutRegionsInput | wardsUpsertWithWhereUniqueWithoutRegionsInput[]
    createMany?: wardsCreateManyRegionsInputEnvelope
    set?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    disconnect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    delete?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    connect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    update?: wardsUpdateWithWhereUniqueWithoutRegionsInput | wardsUpdateWithWhereUniqueWithoutRegionsInput[]
    updateMany?: wardsUpdateManyWithWhereWithoutRegionsInput | wardsUpdateManyWithWhereWithoutRegionsInput[]
    deleteMany?: wardsScalarWhereInput | wardsScalarWhereInput[]
  }

  export type districtsUncheckedUpdateManyWithoutRegionsNestedInput = {
    create?: XOR<districtsCreateWithoutRegionsInput, districtsUncheckedCreateWithoutRegionsInput> | districtsCreateWithoutRegionsInput[] | districtsUncheckedCreateWithoutRegionsInput[]
    connectOrCreate?: districtsCreateOrConnectWithoutRegionsInput | districtsCreateOrConnectWithoutRegionsInput[]
    upsert?: districtsUpsertWithWhereUniqueWithoutRegionsInput | districtsUpsertWithWhereUniqueWithoutRegionsInput[]
    createMany?: districtsCreateManyRegionsInputEnvelope
    set?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    disconnect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    delete?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    connect?: districtsWhereUniqueInput | districtsWhereUniqueInput[]
    update?: districtsUpdateWithWhereUniqueWithoutRegionsInput | districtsUpdateWithWhereUniqueWithoutRegionsInput[]
    updateMany?: districtsUpdateManyWithWhereWithoutRegionsInput | districtsUpdateManyWithWhereWithoutRegionsInput[]
    deleteMany?: districtsScalarWhereInput | districtsScalarWhereInput[]
  }

  export type wardsUncheckedUpdateManyWithoutRegionsNestedInput = {
    create?: XOR<wardsCreateWithoutRegionsInput, wardsUncheckedCreateWithoutRegionsInput> | wardsCreateWithoutRegionsInput[] | wardsUncheckedCreateWithoutRegionsInput[]
    connectOrCreate?: wardsCreateOrConnectWithoutRegionsInput | wardsCreateOrConnectWithoutRegionsInput[]
    upsert?: wardsUpsertWithWhereUniqueWithoutRegionsInput | wardsUpsertWithWhereUniqueWithoutRegionsInput[]
    createMany?: wardsCreateManyRegionsInputEnvelope
    set?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    disconnect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    delete?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    connect?: wardsWhereUniqueInput | wardsWhereUniqueInput[]
    update?: wardsUpdateWithWhereUniqueWithoutRegionsInput | wardsUpdateWithWhereUniqueWithoutRegionsInput[]
    updateMany?: wardsUpdateManyWithWhereWithoutRegionsInput | wardsUpdateManyWithWhereWithoutRegionsInput[]
    deleteMany?: wardsScalarWhereInput | wardsScalarWhereInput[]
  }

  export type countriesCreateNestedOneWithoutWardsInput = {
    create?: XOR<countriesCreateWithoutWardsInput, countriesUncheckedCreateWithoutWardsInput>
    connectOrCreate?: countriesCreateOrConnectWithoutWardsInput
    connect?: countriesWhereUniqueInput
  }

  export type districtsCreateNestedOneWithoutWardsInput = {
    create?: XOR<districtsCreateWithoutWardsInput, districtsUncheckedCreateWithoutWardsInput>
    connectOrCreate?: districtsCreateOrConnectWithoutWardsInput
    connect?: districtsWhereUniqueInput
  }

  export type generalCreateNestedOneWithoutWardsInput = {
    create?: XOR<generalCreateWithoutWardsInput, generalUncheckedCreateWithoutWardsInput>
    connectOrCreate?: generalCreateOrConnectWithoutWardsInput
    connect?: generalWhereUniqueInput
  }

  export type regionsCreateNestedOneWithoutWardsInput = {
    create?: XOR<regionsCreateWithoutWardsInput, regionsUncheckedCreateWithoutWardsInput>
    connectOrCreate?: regionsCreateOrConnectWithoutWardsInput
    connect?: regionsWhereUniqueInput
  }

  export type countriesUpdateOneWithoutWardsNestedInput = {
    create?: XOR<countriesCreateWithoutWardsInput, countriesUncheckedCreateWithoutWardsInput>
    connectOrCreate?: countriesCreateOrConnectWithoutWardsInput
    upsert?: countriesUpsertWithoutWardsInput
    disconnect?: countriesWhereInput | boolean
    delete?: countriesWhereInput | boolean
    connect?: countriesWhereUniqueInput
    update?: XOR<XOR<countriesUpdateToOneWithWhereWithoutWardsInput, countriesUpdateWithoutWardsInput>, countriesUncheckedUpdateWithoutWardsInput>
  }

  export type districtsUpdateOneWithoutWardsNestedInput = {
    create?: XOR<districtsCreateWithoutWardsInput, districtsUncheckedCreateWithoutWardsInput>
    connectOrCreate?: districtsCreateOrConnectWithoutWardsInput
    upsert?: districtsUpsertWithoutWardsInput
    disconnect?: districtsWhereInput | boolean
    delete?: districtsWhereInput | boolean
    connect?: districtsWhereUniqueInput
    update?: XOR<XOR<districtsUpdateToOneWithWhereWithoutWardsInput, districtsUpdateWithoutWardsInput>, districtsUncheckedUpdateWithoutWardsInput>
  }

  export type generalUpdateOneWithoutWardsNestedInput = {
    create?: XOR<generalCreateWithoutWardsInput, generalUncheckedCreateWithoutWardsInput>
    connectOrCreate?: generalCreateOrConnectWithoutWardsInput
    upsert?: generalUpsertWithoutWardsInput
    disconnect?: generalWhereInput | boolean
    delete?: generalWhereInput | boolean
    connect?: generalWhereUniqueInput
    update?: XOR<XOR<generalUpdateToOneWithWhereWithoutWardsInput, generalUpdateWithoutWardsInput>, generalUncheckedUpdateWithoutWardsInput>
  }

  export type regionsUpdateOneWithoutWardsNestedInput = {
    create?: XOR<regionsCreateWithoutWardsInput, regionsUncheckedCreateWithoutWardsInput>
    connectOrCreate?: regionsCreateOrConnectWithoutWardsInput
    upsert?: regionsUpsertWithoutWardsInput
    disconnect?: regionsWhereInput | boolean
    delete?: regionsWhereInput | boolean
    connect?: regionsWhereUniqueInput
    update?: XOR<XOR<regionsUpdateToOneWithWhereWithoutWardsInput, regionsUpdateWithoutWardsInput>, regionsUncheckedUpdateWithoutWardsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type NestedBoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type districtsCreateWithoutCountriesInput = {
    district_name?: string | null
    district_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    general?: generalCreateNestedOneWithoutDistrictsInput
    regions?: regionsCreateNestedOneWithoutDistrictsInput
    wards?: wardsCreateNestedManyWithoutDistrictsInput
  }

  export type districtsUncheckedCreateWithoutCountriesInput = {
    district_name?: string | null
    district_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    general_locations_id?: number | null
    region_id?: number | null
    wards?: wardsUncheckedCreateNestedManyWithoutDistrictsInput
  }

  export type districtsCreateOrConnectWithoutCountriesInput = {
    where: districtsWhereUniqueInput
    create: XOR<districtsCreateWithoutCountriesInput, districtsUncheckedCreateWithoutCountriesInput>
  }

  export type districtsCreateManyCountriesInputEnvelope = {
    data: districtsCreateManyCountriesInput | districtsCreateManyCountriesInput[]
    skipDuplicates?: boolean
  }

  export type regionsCreateWithoutCountriesInput = {
    region_name?: string | null
    region_code: number
    is_coastal_area?: boolean | null
    area_from_map?: boolean | null
    coastal_area_type?: string | null
    districts?: districtsCreateNestedManyWithoutRegionsInput
    general?: generalCreateNestedOneWithoutRegionsInput
    wards?: wardsCreateNestedManyWithoutRegionsInput
  }

  export type regionsUncheckedCreateWithoutCountriesInput = {
    region_name?: string | null
    region_code: number
    is_coastal_area?: boolean | null
    area_from_map?: boolean | null
    coastal_area_type?: string | null
    general_locations_id?: number | null
    districts?: districtsUncheckedCreateNestedManyWithoutRegionsInput
    wards?: wardsUncheckedCreateNestedManyWithoutRegionsInput
  }

  export type regionsCreateOrConnectWithoutCountriesInput = {
    where: regionsWhereUniqueInput
    create: XOR<regionsCreateWithoutCountriesInput, regionsUncheckedCreateWithoutCountriesInput>
  }

  export type regionsCreateManyCountriesInputEnvelope = {
    data: regionsCreateManyCountriesInput | regionsCreateManyCountriesInput[]
    skipDuplicates?: boolean
  }

  export type wardsCreateWithoutCountriesInput = {
    ward_name?: string | null
    ward_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    districts?: districtsCreateNestedOneWithoutWardsInput
    general?: generalCreateNestedOneWithoutWardsInput
    regions?: regionsCreateNestedOneWithoutWardsInput
  }

  export type wardsUncheckedCreateWithoutCountriesInput = {
    ward_name?: string | null
    ward_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    district_id?: number | null
    region_id?: number | null
    general_locations_id?: number | null
  }

  export type wardsCreateOrConnectWithoutCountriesInput = {
    where: wardsWhereUniqueInput
    create: XOR<wardsCreateWithoutCountriesInput, wardsUncheckedCreateWithoutCountriesInput>
  }

  export type wardsCreateManyCountriesInputEnvelope = {
    data: wardsCreateManyCountriesInput | wardsCreateManyCountriesInput[]
    skipDuplicates?: boolean
  }

  export type districtsUpsertWithWhereUniqueWithoutCountriesInput = {
    where: districtsWhereUniqueInput
    update: XOR<districtsUpdateWithoutCountriesInput, districtsUncheckedUpdateWithoutCountriesInput>
    create: XOR<districtsCreateWithoutCountriesInput, districtsUncheckedCreateWithoutCountriesInput>
  }

  export type districtsUpdateWithWhereUniqueWithoutCountriesInput = {
    where: districtsWhereUniqueInput
    data: XOR<districtsUpdateWithoutCountriesInput, districtsUncheckedUpdateWithoutCountriesInput>
  }

  export type districtsUpdateManyWithWhereWithoutCountriesInput = {
    where: districtsScalarWhereInput
    data: XOR<districtsUpdateManyMutationInput, districtsUncheckedUpdateManyWithoutCountriesInput>
  }

  export type districtsScalarWhereInput = {
    AND?: districtsScalarWhereInput | districtsScalarWhereInput[]
    OR?: districtsScalarWhereInput[]
    NOT?: districtsScalarWhereInput | districtsScalarWhereInput[]
    district_name?: StringNullableFilter<"districts"> | string | null
    district_code?: IntFilter<"districts"> | number
    is_coastal_area?: BoolNullableFilter<"districts"> | boolean | null
    coastal_area_type?: StringNullableFilter<"districts"> | string | null
    area_from_map?: BoolNullableFilter<"districts"> | boolean | null
    general_locations_id?: IntNullableFilter<"districts"> | number | null
    region_id?: IntNullableFilter<"districts"> | number | null
    country_id?: IntNullableFilter<"districts"> | number | null
  }

  export type regionsUpsertWithWhereUniqueWithoutCountriesInput = {
    where: regionsWhereUniqueInput
    update: XOR<regionsUpdateWithoutCountriesInput, regionsUncheckedUpdateWithoutCountriesInput>
    create: XOR<regionsCreateWithoutCountriesInput, regionsUncheckedCreateWithoutCountriesInput>
  }

  export type regionsUpdateWithWhereUniqueWithoutCountriesInput = {
    where: regionsWhereUniqueInput
    data: XOR<regionsUpdateWithoutCountriesInput, regionsUncheckedUpdateWithoutCountriesInput>
  }

  export type regionsUpdateManyWithWhereWithoutCountriesInput = {
    where: regionsScalarWhereInput
    data: XOR<regionsUpdateManyMutationInput, regionsUncheckedUpdateManyWithoutCountriesInput>
  }

  export type regionsScalarWhereInput = {
    AND?: regionsScalarWhereInput | regionsScalarWhereInput[]
    OR?: regionsScalarWhereInput[]
    NOT?: regionsScalarWhereInput | regionsScalarWhereInput[]
    region_name?: StringNullableFilter<"regions"> | string | null
    region_code?: IntFilter<"regions"> | number
    is_coastal_area?: BoolNullableFilter<"regions"> | boolean | null
    area_from_map?: BoolNullableFilter<"regions"> | boolean | null
    coastal_area_type?: StringNullableFilter<"regions"> | string | null
    general_locations_id?: IntNullableFilter<"regions"> | number | null
    country_id?: IntNullableFilter<"regions"> | number | null
  }

  export type wardsUpsertWithWhereUniqueWithoutCountriesInput = {
    where: wardsWhereUniqueInput
    update: XOR<wardsUpdateWithoutCountriesInput, wardsUncheckedUpdateWithoutCountriesInput>
    create: XOR<wardsCreateWithoutCountriesInput, wardsUncheckedCreateWithoutCountriesInput>
  }

  export type wardsUpdateWithWhereUniqueWithoutCountriesInput = {
    where: wardsWhereUniqueInput
    data: XOR<wardsUpdateWithoutCountriesInput, wardsUncheckedUpdateWithoutCountriesInput>
  }

  export type wardsUpdateManyWithWhereWithoutCountriesInput = {
    where: wardsScalarWhereInput
    data: XOR<wardsUpdateManyMutationInput, wardsUncheckedUpdateManyWithoutCountriesInput>
  }

  export type wardsScalarWhereInput = {
    AND?: wardsScalarWhereInput | wardsScalarWhereInput[]
    OR?: wardsScalarWhereInput[]
    NOT?: wardsScalarWhereInput | wardsScalarWhereInput[]
    ward_name?: StringNullableFilter<"wards"> | string | null
    ward_code?: IntFilter<"wards"> | number
    is_coastal_area?: BoolNullableFilter<"wards"> | boolean | null
    coastal_area_type?: StringNullableFilter<"wards"> | string | null
    area_from_map?: BoolNullableFilter<"wards"> | boolean | null
    district_id?: IntNullableFilter<"wards"> | number | null
    region_id?: IntNullableFilter<"wards"> | number | null
    country_id?: IntNullableFilter<"wards"> | number | null
    general_locations_id?: IntNullableFilter<"wards"> | number | null
  }

  export type countriesCreateWithoutDistrictsInput = {
    iso: string
    name: string
    nicename: string
    iso3?: string | null
    numcode?: number | null
    phonecode: number
    regions?: regionsCreateNestedManyWithoutCountriesInput
    wards?: wardsCreateNestedManyWithoutCountriesInput
  }

  export type countriesUncheckedCreateWithoutDistrictsInput = {
    id?: number
    iso: string
    name: string
    nicename: string
    iso3?: string | null
    numcode?: number | null
    phonecode: number
    regions?: regionsUncheckedCreateNestedManyWithoutCountriesInput
    wards?: wardsUncheckedCreateNestedManyWithoutCountriesInput
  }

  export type countriesCreateOrConnectWithoutDistrictsInput = {
    where: countriesWhereUniqueInput
    create: XOR<countriesCreateWithoutDistrictsInput, countriesUncheckedCreateWithoutDistrictsInput>
  }

  export type generalCreateWithoutDistrictsInput = {
    country_id?: number | null
    region: string
    regioncode: number
    district: string
    districtcode: number
    ward: string
    wardcode: number
    street?: string | null
    places?: placesCreateNestedManyWithoutGeneralInput
    regions?: regionsCreateNestedManyWithoutGeneralInput
    wards?: wardsCreateNestedManyWithoutGeneralInput
  }

  export type generalUncheckedCreateWithoutDistrictsInput = {
    id?: number
    country_id?: number | null
    region: string
    regioncode: number
    district: string
    districtcode: number
    ward: string
    wardcode: number
    street?: string | null
    places?: placesUncheckedCreateNestedManyWithoutGeneralInput
    regions?: regionsUncheckedCreateNestedManyWithoutGeneralInput
    wards?: wardsUncheckedCreateNestedManyWithoutGeneralInput
  }

  export type generalCreateOrConnectWithoutDistrictsInput = {
    where: generalWhereUniqueInput
    create: XOR<generalCreateWithoutDistrictsInput, generalUncheckedCreateWithoutDistrictsInput>
  }

  export type regionsCreateWithoutDistrictsInput = {
    region_name?: string | null
    region_code: number
    is_coastal_area?: boolean | null
    area_from_map?: boolean | null
    coastal_area_type?: string | null
    countries?: countriesCreateNestedOneWithoutRegionsInput
    general?: generalCreateNestedOneWithoutRegionsInput
    wards?: wardsCreateNestedManyWithoutRegionsInput
  }

  export type regionsUncheckedCreateWithoutDistrictsInput = {
    region_name?: string | null
    region_code: number
    is_coastal_area?: boolean | null
    area_from_map?: boolean | null
    coastal_area_type?: string | null
    general_locations_id?: number | null
    country_id?: number | null
    wards?: wardsUncheckedCreateNestedManyWithoutRegionsInput
  }

  export type regionsCreateOrConnectWithoutDistrictsInput = {
    where: regionsWhereUniqueInput
    create: XOR<regionsCreateWithoutDistrictsInput, regionsUncheckedCreateWithoutDistrictsInput>
  }

  export type wardsCreateWithoutDistrictsInput = {
    ward_name?: string | null
    ward_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    countries?: countriesCreateNestedOneWithoutWardsInput
    general?: generalCreateNestedOneWithoutWardsInput
    regions?: regionsCreateNestedOneWithoutWardsInput
  }

  export type wardsUncheckedCreateWithoutDistrictsInput = {
    ward_name?: string | null
    ward_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    region_id?: number | null
    country_id?: number | null
    general_locations_id?: number | null
  }

  export type wardsCreateOrConnectWithoutDistrictsInput = {
    where: wardsWhereUniqueInput
    create: XOR<wardsCreateWithoutDistrictsInput, wardsUncheckedCreateWithoutDistrictsInput>
  }

  export type wardsCreateManyDistrictsInputEnvelope = {
    data: wardsCreateManyDistrictsInput | wardsCreateManyDistrictsInput[]
    skipDuplicates?: boolean
  }

  export type countriesUpsertWithoutDistrictsInput = {
    update: XOR<countriesUpdateWithoutDistrictsInput, countriesUncheckedUpdateWithoutDistrictsInput>
    create: XOR<countriesCreateWithoutDistrictsInput, countriesUncheckedCreateWithoutDistrictsInput>
    where?: countriesWhereInput
  }

  export type countriesUpdateToOneWithWhereWithoutDistrictsInput = {
    where?: countriesWhereInput
    data: XOR<countriesUpdateWithoutDistrictsInput, countriesUncheckedUpdateWithoutDistrictsInput>
  }

  export type countriesUpdateWithoutDistrictsInput = {
    iso?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nicename?: StringFieldUpdateOperationsInput | string
    iso3?: NullableStringFieldUpdateOperationsInput | string | null
    numcode?: NullableIntFieldUpdateOperationsInput | number | null
    phonecode?: IntFieldUpdateOperationsInput | number
    regions?: regionsUpdateManyWithoutCountriesNestedInput
    wards?: wardsUpdateManyWithoutCountriesNestedInput
  }

  export type countriesUncheckedUpdateWithoutDistrictsInput = {
    id?: IntFieldUpdateOperationsInput | number
    iso?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nicename?: StringFieldUpdateOperationsInput | string
    iso3?: NullableStringFieldUpdateOperationsInput | string | null
    numcode?: NullableIntFieldUpdateOperationsInput | number | null
    phonecode?: IntFieldUpdateOperationsInput | number
    regions?: regionsUncheckedUpdateManyWithoutCountriesNestedInput
    wards?: wardsUncheckedUpdateManyWithoutCountriesNestedInput
  }

  export type generalUpsertWithoutDistrictsInput = {
    update: XOR<generalUpdateWithoutDistrictsInput, generalUncheckedUpdateWithoutDistrictsInput>
    create: XOR<generalCreateWithoutDistrictsInput, generalUncheckedCreateWithoutDistrictsInput>
    where?: generalWhereInput
  }

  export type generalUpdateToOneWithWhereWithoutDistrictsInput = {
    where?: generalWhereInput
    data: XOR<generalUpdateWithoutDistrictsInput, generalUncheckedUpdateWithoutDistrictsInput>
  }

  export type generalUpdateWithoutDistrictsInput = {
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    region?: StringFieldUpdateOperationsInput | string
    regioncode?: IntFieldUpdateOperationsInput | number
    district?: StringFieldUpdateOperationsInput | string
    districtcode?: IntFieldUpdateOperationsInput | number
    ward?: StringFieldUpdateOperationsInput | string
    wardcode?: IntFieldUpdateOperationsInput | number
    street?: NullableStringFieldUpdateOperationsInput | string | null
    places?: placesUpdateManyWithoutGeneralNestedInput
    regions?: regionsUpdateManyWithoutGeneralNestedInput
    wards?: wardsUpdateManyWithoutGeneralNestedInput
  }

  export type generalUncheckedUpdateWithoutDistrictsInput = {
    id?: IntFieldUpdateOperationsInput | number
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    region?: StringFieldUpdateOperationsInput | string
    regioncode?: IntFieldUpdateOperationsInput | number
    district?: StringFieldUpdateOperationsInput | string
    districtcode?: IntFieldUpdateOperationsInput | number
    ward?: StringFieldUpdateOperationsInput | string
    wardcode?: IntFieldUpdateOperationsInput | number
    street?: NullableStringFieldUpdateOperationsInput | string | null
    places?: placesUncheckedUpdateManyWithoutGeneralNestedInput
    regions?: regionsUncheckedUpdateManyWithoutGeneralNestedInput
    wards?: wardsUncheckedUpdateManyWithoutGeneralNestedInput
  }

  export type regionsUpsertWithoutDistrictsInput = {
    update: XOR<regionsUpdateWithoutDistrictsInput, regionsUncheckedUpdateWithoutDistrictsInput>
    create: XOR<regionsCreateWithoutDistrictsInput, regionsUncheckedCreateWithoutDistrictsInput>
    where?: regionsWhereInput
  }

  export type regionsUpdateToOneWithWhereWithoutDistrictsInput = {
    where?: regionsWhereInput
    data: XOR<regionsUpdateWithoutDistrictsInput, regionsUncheckedUpdateWithoutDistrictsInput>
  }

  export type regionsUpdateWithoutDistrictsInput = {
    region_name?: NullableStringFieldUpdateOperationsInput | string | null
    region_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    countries?: countriesUpdateOneWithoutRegionsNestedInput
    general?: generalUpdateOneWithoutRegionsNestedInput
    wards?: wardsUpdateManyWithoutRegionsNestedInput
  }

  export type regionsUncheckedUpdateWithoutDistrictsInput = {
    region_name?: NullableStringFieldUpdateOperationsInput | string | null
    region_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    wards?: wardsUncheckedUpdateManyWithoutRegionsNestedInput
  }

  export type wardsUpsertWithWhereUniqueWithoutDistrictsInput = {
    where: wardsWhereUniqueInput
    update: XOR<wardsUpdateWithoutDistrictsInput, wardsUncheckedUpdateWithoutDistrictsInput>
    create: XOR<wardsCreateWithoutDistrictsInput, wardsUncheckedCreateWithoutDistrictsInput>
  }

  export type wardsUpdateWithWhereUniqueWithoutDistrictsInput = {
    where: wardsWhereUniqueInput
    data: XOR<wardsUpdateWithoutDistrictsInput, wardsUncheckedUpdateWithoutDistrictsInput>
  }

  export type wardsUpdateManyWithWhereWithoutDistrictsInput = {
    where: wardsScalarWhereInput
    data: XOR<wardsUpdateManyMutationInput, wardsUncheckedUpdateManyWithoutDistrictsInput>
  }

  export type districtsCreateWithoutGeneralInput = {
    district_name?: string | null
    district_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    countries?: countriesCreateNestedOneWithoutDistrictsInput
    regions?: regionsCreateNestedOneWithoutDistrictsInput
    wards?: wardsCreateNestedManyWithoutDistrictsInput
  }

  export type districtsUncheckedCreateWithoutGeneralInput = {
    district_name?: string | null
    district_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    region_id?: number | null
    country_id?: number | null
    wards?: wardsUncheckedCreateNestedManyWithoutDistrictsInput
  }

  export type districtsCreateOrConnectWithoutGeneralInput = {
    where: districtsWhereUniqueInput
    create: XOR<districtsCreateWithoutGeneralInput, districtsUncheckedCreateWithoutGeneralInput>
  }

  export type districtsCreateManyGeneralInputEnvelope = {
    data: districtsCreateManyGeneralInput | districtsCreateManyGeneralInput[]
    skipDuplicates?: boolean
  }

  export type placesCreateWithoutGeneralInput = {
    place_name?: string | null
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    ward_id?: number | null
    district_id?: number | null
    region_id?: number | null
    country_id?: number | null
  }

  export type placesUncheckedCreateWithoutGeneralInput = {
    id?: number
    place_name?: string | null
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    ward_id?: number | null
    district_id?: number | null
    region_id?: number | null
    country_id?: number | null
  }

  export type placesCreateOrConnectWithoutGeneralInput = {
    where: placesWhereUniqueInput
    create: XOR<placesCreateWithoutGeneralInput, placesUncheckedCreateWithoutGeneralInput>
  }

  export type placesCreateManyGeneralInputEnvelope = {
    data: placesCreateManyGeneralInput | placesCreateManyGeneralInput[]
    skipDuplicates?: boolean
  }

  export type regionsCreateWithoutGeneralInput = {
    region_name?: string | null
    region_code: number
    is_coastal_area?: boolean | null
    area_from_map?: boolean | null
    coastal_area_type?: string | null
    districts?: districtsCreateNestedManyWithoutRegionsInput
    countries?: countriesCreateNestedOneWithoutRegionsInput
    wards?: wardsCreateNestedManyWithoutRegionsInput
  }

  export type regionsUncheckedCreateWithoutGeneralInput = {
    region_name?: string | null
    region_code: number
    is_coastal_area?: boolean | null
    area_from_map?: boolean | null
    coastal_area_type?: string | null
    country_id?: number | null
    districts?: districtsUncheckedCreateNestedManyWithoutRegionsInput
    wards?: wardsUncheckedCreateNestedManyWithoutRegionsInput
  }

  export type regionsCreateOrConnectWithoutGeneralInput = {
    where: regionsWhereUniqueInput
    create: XOR<regionsCreateWithoutGeneralInput, regionsUncheckedCreateWithoutGeneralInput>
  }

  export type regionsCreateManyGeneralInputEnvelope = {
    data: regionsCreateManyGeneralInput | regionsCreateManyGeneralInput[]
    skipDuplicates?: boolean
  }

  export type wardsCreateWithoutGeneralInput = {
    ward_name?: string | null
    ward_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    countries?: countriesCreateNestedOneWithoutWardsInput
    districts?: districtsCreateNestedOneWithoutWardsInput
    regions?: regionsCreateNestedOneWithoutWardsInput
  }

  export type wardsUncheckedCreateWithoutGeneralInput = {
    ward_name?: string | null
    ward_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    district_id?: number | null
    region_id?: number | null
    country_id?: number | null
  }

  export type wardsCreateOrConnectWithoutGeneralInput = {
    where: wardsWhereUniqueInput
    create: XOR<wardsCreateWithoutGeneralInput, wardsUncheckedCreateWithoutGeneralInput>
  }

  export type wardsCreateManyGeneralInputEnvelope = {
    data: wardsCreateManyGeneralInput | wardsCreateManyGeneralInput[]
    skipDuplicates?: boolean
  }

  export type districtsUpsertWithWhereUniqueWithoutGeneralInput = {
    where: districtsWhereUniqueInput
    update: XOR<districtsUpdateWithoutGeneralInput, districtsUncheckedUpdateWithoutGeneralInput>
    create: XOR<districtsCreateWithoutGeneralInput, districtsUncheckedCreateWithoutGeneralInput>
  }

  export type districtsUpdateWithWhereUniqueWithoutGeneralInput = {
    where: districtsWhereUniqueInput
    data: XOR<districtsUpdateWithoutGeneralInput, districtsUncheckedUpdateWithoutGeneralInput>
  }

  export type districtsUpdateManyWithWhereWithoutGeneralInput = {
    where: districtsScalarWhereInput
    data: XOR<districtsUpdateManyMutationInput, districtsUncheckedUpdateManyWithoutGeneralInput>
  }

  export type placesUpsertWithWhereUniqueWithoutGeneralInput = {
    where: placesWhereUniqueInput
    update: XOR<placesUpdateWithoutGeneralInput, placesUncheckedUpdateWithoutGeneralInput>
    create: XOR<placesCreateWithoutGeneralInput, placesUncheckedCreateWithoutGeneralInput>
  }

  export type placesUpdateWithWhereUniqueWithoutGeneralInput = {
    where: placesWhereUniqueInput
    data: XOR<placesUpdateWithoutGeneralInput, placesUncheckedUpdateWithoutGeneralInput>
  }

  export type placesUpdateManyWithWhereWithoutGeneralInput = {
    where: placesScalarWhereInput
    data: XOR<placesUpdateManyMutationInput, placesUncheckedUpdateManyWithoutGeneralInput>
  }

  export type placesScalarWhereInput = {
    AND?: placesScalarWhereInput | placesScalarWhereInput[]
    OR?: placesScalarWhereInput[]
    NOT?: placesScalarWhereInput | placesScalarWhereInput[]
    id?: IntFilter<"places"> | number
    place_name?: StringNullableFilter<"places"> | string | null
    is_coastal_area?: BoolNullableFilter<"places"> | boolean | null
    coastal_area_type?: StringNullableFilter<"places"> | string | null
    area_from_map?: BoolNullableFilter<"places"> | boolean | null
    ward_id?: IntNullableFilter<"places"> | number | null
    district_id?: IntNullableFilter<"places"> | number | null
    region_id?: IntNullableFilter<"places"> | number | null
    country_id?: IntNullableFilter<"places"> | number | null
    general_locations_id?: IntNullableFilter<"places"> | number | null
  }

  export type regionsUpsertWithWhereUniqueWithoutGeneralInput = {
    where: regionsWhereUniqueInput
    update: XOR<regionsUpdateWithoutGeneralInput, regionsUncheckedUpdateWithoutGeneralInput>
    create: XOR<regionsCreateWithoutGeneralInput, regionsUncheckedCreateWithoutGeneralInput>
  }

  export type regionsUpdateWithWhereUniqueWithoutGeneralInput = {
    where: regionsWhereUniqueInput
    data: XOR<regionsUpdateWithoutGeneralInput, regionsUncheckedUpdateWithoutGeneralInput>
  }

  export type regionsUpdateManyWithWhereWithoutGeneralInput = {
    where: regionsScalarWhereInput
    data: XOR<regionsUpdateManyMutationInput, regionsUncheckedUpdateManyWithoutGeneralInput>
  }

  export type wardsUpsertWithWhereUniqueWithoutGeneralInput = {
    where: wardsWhereUniqueInput
    update: XOR<wardsUpdateWithoutGeneralInput, wardsUncheckedUpdateWithoutGeneralInput>
    create: XOR<wardsCreateWithoutGeneralInput, wardsUncheckedCreateWithoutGeneralInput>
  }

  export type wardsUpdateWithWhereUniqueWithoutGeneralInput = {
    where: wardsWhereUniqueInput
    data: XOR<wardsUpdateWithoutGeneralInput, wardsUncheckedUpdateWithoutGeneralInput>
  }

  export type wardsUpdateManyWithWhereWithoutGeneralInput = {
    where: wardsScalarWhereInput
    data: XOR<wardsUpdateManyMutationInput, wardsUncheckedUpdateManyWithoutGeneralInput>
  }

  export type generalCreateWithoutPlacesInput = {
    country_id?: number | null
    region: string
    regioncode: number
    district: string
    districtcode: number
    ward: string
    wardcode: number
    street?: string | null
    districts?: districtsCreateNestedManyWithoutGeneralInput
    regions?: regionsCreateNestedManyWithoutGeneralInput
    wards?: wardsCreateNestedManyWithoutGeneralInput
  }

  export type generalUncheckedCreateWithoutPlacesInput = {
    id?: number
    country_id?: number | null
    region: string
    regioncode: number
    district: string
    districtcode: number
    ward: string
    wardcode: number
    street?: string | null
    districts?: districtsUncheckedCreateNestedManyWithoutGeneralInput
    regions?: regionsUncheckedCreateNestedManyWithoutGeneralInput
    wards?: wardsUncheckedCreateNestedManyWithoutGeneralInput
  }

  export type generalCreateOrConnectWithoutPlacesInput = {
    where: generalWhereUniqueInput
    create: XOR<generalCreateWithoutPlacesInput, generalUncheckedCreateWithoutPlacesInput>
  }

  export type generalUpsertWithoutPlacesInput = {
    update: XOR<generalUpdateWithoutPlacesInput, generalUncheckedUpdateWithoutPlacesInput>
    create: XOR<generalCreateWithoutPlacesInput, generalUncheckedCreateWithoutPlacesInput>
    where?: generalWhereInput
  }

  export type generalUpdateToOneWithWhereWithoutPlacesInput = {
    where?: generalWhereInput
    data: XOR<generalUpdateWithoutPlacesInput, generalUncheckedUpdateWithoutPlacesInput>
  }

  export type generalUpdateWithoutPlacesInput = {
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    region?: StringFieldUpdateOperationsInput | string
    regioncode?: IntFieldUpdateOperationsInput | number
    district?: StringFieldUpdateOperationsInput | string
    districtcode?: IntFieldUpdateOperationsInput | number
    ward?: StringFieldUpdateOperationsInput | string
    wardcode?: IntFieldUpdateOperationsInput | number
    street?: NullableStringFieldUpdateOperationsInput | string | null
    districts?: districtsUpdateManyWithoutGeneralNestedInput
    regions?: regionsUpdateManyWithoutGeneralNestedInput
    wards?: wardsUpdateManyWithoutGeneralNestedInput
  }

  export type generalUncheckedUpdateWithoutPlacesInput = {
    id?: IntFieldUpdateOperationsInput | number
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    region?: StringFieldUpdateOperationsInput | string
    regioncode?: IntFieldUpdateOperationsInput | number
    district?: StringFieldUpdateOperationsInput | string
    districtcode?: IntFieldUpdateOperationsInput | number
    ward?: StringFieldUpdateOperationsInput | string
    wardcode?: IntFieldUpdateOperationsInput | number
    street?: NullableStringFieldUpdateOperationsInput | string | null
    districts?: districtsUncheckedUpdateManyWithoutGeneralNestedInput
    regions?: regionsUncheckedUpdateManyWithoutGeneralNestedInput
    wards?: wardsUncheckedUpdateManyWithoutGeneralNestedInput
  }

  export type districtsCreateWithoutRegionsInput = {
    district_name?: string | null
    district_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    countries?: countriesCreateNestedOneWithoutDistrictsInput
    general?: generalCreateNestedOneWithoutDistrictsInput
    wards?: wardsCreateNestedManyWithoutDistrictsInput
  }

  export type districtsUncheckedCreateWithoutRegionsInput = {
    district_name?: string | null
    district_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    general_locations_id?: number | null
    country_id?: number | null
    wards?: wardsUncheckedCreateNestedManyWithoutDistrictsInput
  }

  export type districtsCreateOrConnectWithoutRegionsInput = {
    where: districtsWhereUniqueInput
    create: XOR<districtsCreateWithoutRegionsInput, districtsUncheckedCreateWithoutRegionsInput>
  }

  export type districtsCreateManyRegionsInputEnvelope = {
    data: districtsCreateManyRegionsInput | districtsCreateManyRegionsInput[]
    skipDuplicates?: boolean
  }

  export type countriesCreateWithoutRegionsInput = {
    iso: string
    name: string
    nicename: string
    iso3?: string | null
    numcode?: number | null
    phonecode: number
    districts?: districtsCreateNestedManyWithoutCountriesInput
    wards?: wardsCreateNestedManyWithoutCountriesInput
  }

  export type countriesUncheckedCreateWithoutRegionsInput = {
    id?: number
    iso: string
    name: string
    nicename: string
    iso3?: string | null
    numcode?: number | null
    phonecode: number
    districts?: districtsUncheckedCreateNestedManyWithoutCountriesInput
    wards?: wardsUncheckedCreateNestedManyWithoutCountriesInput
  }

  export type countriesCreateOrConnectWithoutRegionsInput = {
    where: countriesWhereUniqueInput
    create: XOR<countriesCreateWithoutRegionsInput, countriesUncheckedCreateWithoutRegionsInput>
  }

  export type generalCreateWithoutRegionsInput = {
    country_id?: number | null
    region: string
    regioncode: number
    district: string
    districtcode: number
    ward: string
    wardcode: number
    street?: string | null
    districts?: districtsCreateNestedManyWithoutGeneralInput
    places?: placesCreateNestedManyWithoutGeneralInput
    wards?: wardsCreateNestedManyWithoutGeneralInput
  }

  export type generalUncheckedCreateWithoutRegionsInput = {
    id?: number
    country_id?: number | null
    region: string
    regioncode: number
    district: string
    districtcode: number
    ward: string
    wardcode: number
    street?: string | null
    districts?: districtsUncheckedCreateNestedManyWithoutGeneralInput
    places?: placesUncheckedCreateNestedManyWithoutGeneralInput
    wards?: wardsUncheckedCreateNestedManyWithoutGeneralInput
  }

  export type generalCreateOrConnectWithoutRegionsInput = {
    where: generalWhereUniqueInput
    create: XOR<generalCreateWithoutRegionsInput, generalUncheckedCreateWithoutRegionsInput>
  }

  export type wardsCreateWithoutRegionsInput = {
    ward_name?: string | null
    ward_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    countries?: countriesCreateNestedOneWithoutWardsInput
    districts?: districtsCreateNestedOneWithoutWardsInput
    general?: generalCreateNestedOneWithoutWardsInput
  }

  export type wardsUncheckedCreateWithoutRegionsInput = {
    ward_name?: string | null
    ward_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    district_id?: number | null
    country_id?: number | null
    general_locations_id?: number | null
  }

  export type wardsCreateOrConnectWithoutRegionsInput = {
    where: wardsWhereUniqueInput
    create: XOR<wardsCreateWithoutRegionsInput, wardsUncheckedCreateWithoutRegionsInput>
  }

  export type wardsCreateManyRegionsInputEnvelope = {
    data: wardsCreateManyRegionsInput | wardsCreateManyRegionsInput[]
    skipDuplicates?: boolean
  }

  export type districtsUpsertWithWhereUniqueWithoutRegionsInput = {
    where: districtsWhereUniqueInput
    update: XOR<districtsUpdateWithoutRegionsInput, districtsUncheckedUpdateWithoutRegionsInput>
    create: XOR<districtsCreateWithoutRegionsInput, districtsUncheckedCreateWithoutRegionsInput>
  }

  export type districtsUpdateWithWhereUniqueWithoutRegionsInput = {
    where: districtsWhereUniqueInput
    data: XOR<districtsUpdateWithoutRegionsInput, districtsUncheckedUpdateWithoutRegionsInput>
  }

  export type districtsUpdateManyWithWhereWithoutRegionsInput = {
    where: districtsScalarWhereInput
    data: XOR<districtsUpdateManyMutationInput, districtsUncheckedUpdateManyWithoutRegionsInput>
  }

  export type countriesUpsertWithoutRegionsInput = {
    update: XOR<countriesUpdateWithoutRegionsInput, countriesUncheckedUpdateWithoutRegionsInput>
    create: XOR<countriesCreateWithoutRegionsInput, countriesUncheckedCreateWithoutRegionsInput>
    where?: countriesWhereInput
  }

  export type countriesUpdateToOneWithWhereWithoutRegionsInput = {
    where?: countriesWhereInput
    data: XOR<countriesUpdateWithoutRegionsInput, countriesUncheckedUpdateWithoutRegionsInput>
  }

  export type countriesUpdateWithoutRegionsInput = {
    iso?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nicename?: StringFieldUpdateOperationsInput | string
    iso3?: NullableStringFieldUpdateOperationsInput | string | null
    numcode?: NullableIntFieldUpdateOperationsInput | number | null
    phonecode?: IntFieldUpdateOperationsInput | number
    districts?: districtsUpdateManyWithoutCountriesNestedInput
    wards?: wardsUpdateManyWithoutCountriesNestedInput
  }

  export type countriesUncheckedUpdateWithoutRegionsInput = {
    id?: IntFieldUpdateOperationsInput | number
    iso?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nicename?: StringFieldUpdateOperationsInput | string
    iso3?: NullableStringFieldUpdateOperationsInput | string | null
    numcode?: NullableIntFieldUpdateOperationsInput | number | null
    phonecode?: IntFieldUpdateOperationsInput | number
    districts?: districtsUncheckedUpdateManyWithoutCountriesNestedInput
    wards?: wardsUncheckedUpdateManyWithoutCountriesNestedInput
  }

  export type generalUpsertWithoutRegionsInput = {
    update: XOR<generalUpdateWithoutRegionsInput, generalUncheckedUpdateWithoutRegionsInput>
    create: XOR<generalCreateWithoutRegionsInput, generalUncheckedCreateWithoutRegionsInput>
    where?: generalWhereInput
  }

  export type generalUpdateToOneWithWhereWithoutRegionsInput = {
    where?: generalWhereInput
    data: XOR<generalUpdateWithoutRegionsInput, generalUncheckedUpdateWithoutRegionsInput>
  }

  export type generalUpdateWithoutRegionsInput = {
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    region?: StringFieldUpdateOperationsInput | string
    regioncode?: IntFieldUpdateOperationsInput | number
    district?: StringFieldUpdateOperationsInput | string
    districtcode?: IntFieldUpdateOperationsInput | number
    ward?: StringFieldUpdateOperationsInput | string
    wardcode?: IntFieldUpdateOperationsInput | number
    street?: NullableStringFieldUpdateOperationsInput | string | null
    districts?: districtsUpdateManyWithoutGeneralNestedInput
    places?: placesUpdateManyWithoutGeneralNestedInput
    wards?: wardsUpdateManyWithoutGeneralNestedInput
  }

  export type generalUncheckedUpdateWithoutRegionsInput = {
    id?: IntFieldUpdateOperationsInput | number
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    region?: StringFieldUpdateOperationsInput | string
    regioncode?: IntFieldUpdateOperationsInput | number
    district?: StringFieldUpdateOperationsInput | string
    districtcode?: IntFieldUpdateOperationsInput | number
    ward?: StringFieldUpdateOperationsInput | string
    wardcode?: IntFieldUpdateOperationsInput | number
    street?: NullableStringFieldUpdateOperationsInput | string | null
    districts?: districtsUncheckedUpdateManyWithoutGeneralNestedInput
    places?: placesUncheckedUpdateManyWithoutGeneralNestedInput
    wards?: wardsUncheckedUpdateManyWithoutGeneralNestedInput
  }

  export type wardsUpsertWithWhereUniqueWithoutRegionsInput = {
    where: wardsWhereUniqueInput
    update: XOR<wardsUpdateWithoutRegionsInput, wardsUncheckedUpdateWithoutRegionsInput>
    create: XOR<wardsCreateWithoutRegionsInput, wardsUncheckedCreateWithoutRegionsInput>
  }

  export type wardsUpdateWithWhereUniqueWithoutRegionsInput = {
    where: wardsWhereUniqueInput
    data: XOR<wardsUpdateWithoutRegionsInput, wardsUncheckedUpdateWithoutRegionsInput>
  }

  export type wardsUpdateManyWithWhereWithoutRegionsInput = {
    where: wardsScalarWhereInput
    data: XOR<wardsUpdateManyMutationInput, wardsUncheckedUpdateManyWithoutRegionsInput>
  }

  export type countriesCreateWithoutWardsInput = {
    iso: string
    name: string
    nicename: string
    iso3?: string | null
    numcode?: number | null
    phonecode: number
    districts?: districtsCreateNestedManyWithoutCountriesInput
    regions?: regionsCreateNestedManyWithoutCountriesInput
  }

  export type countriesUncheckedCreateWithoutWardsInput = {
    id?: number
    iso: string
    name: string
    nicename: string
    iso3?: string | null
    numcode?: number | null
    phonecode: number
    districts?: districtsUncheckedCreateNestedManyWithoutCountriesInput
    regions?: regionsUncheckedCreateNestedManyWithoutCountriesInput
  }

  export type countriesCreateOrConnectWithoutWardsInput = {
    where: countriesWhereUniqueInput
    create: XOR<countriesCreateWithoutWardsInput, countriesUncheckedCreateWithoutWardsInput>
  }

  export type districtsCreateWithoutWardsInput = {
    district_name?: string | null
    district_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    countries?: countriesCreateNestedOneWithoutDistrictsInput
    general?: generalCreateNestedOneWithoutDistrictsInput
    regions?: regionsCreateNestedOneWithoutDistrictsInput
  }

  export type districtsUncheckedCreateWithoutWardsInput = {
    district_name?: string | null
    district_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    general_locations_id?: number | null
    region_id?: number | null
    country_id?: number | null
  }

  export type districtsCreateOrConnectWithoutWardsInput = {
    where: districtsWhereUniqueInput
    create: XOR<districtsCreateWithoutWardsInput, districtsUncheckedCreateWithoutWardsInput>
  }

  export type generalCreateWithoutWardsInput = {
    country_id?: number | null
    region: string
    regioncode: number
    district: string
    districtcode: number
    ward: string
    wardcode: number
    street?: string | null
    districts?: districtsCreateNestedManyWithoutGeneralInput
    places?: placesCreateNestedManyWithoutGeneralInput
    regions?: regionsCreateNestedManyWithoutGeneralInput
  }

  export type generalUncheckedCreateWithoutWardsInput = {
    id?: number
    country_id?: number | null
    region: string
    regioncode: number
    district: string
    districtcode: number
    ward: string
    wardcode: number
    street?: string | null
    districts?: districtsUncheckedCreateNestedManyWithoutGeneralInput
    places?: placesUncheckedCreateNestedManyWithoutGeneralInput
    regions?: regionsUncheckedCreateNestedManyWithoutGeneralInput
  }

  export type generalCreateOrConnectWithoutWardsInput = {
    where: generalWhereUniqueInput
    create: XOR<generalCreateWithoutWardsInput, generalUncheckedCreateWithoutWardsInput>
  }

  export type regionsCreateWithoutWardsInput = {
    region_name?: string | null
    region_code: number
    is_coastal_area?: boolean | null
    area_from_map?: boolean | null
    coastal_area_type?: string | null
    districts?: districtsCreateNestedManyWithoutRegionsInput
    countries?: countriesCreateNestedOneWithoutRegionsInput
    general?: generalCreateNestedOneWithoutRegionsInput
  }

  export type regionsUncheckedCreateWithoutWardsInput = {
    region_name?: string | null
    region_code: number
    is_coastal_area?: boolean | null
    area_from_map?: boolean | null
    coastal_area_type?: string | null
    general_locations_id?: number | null
    country_id?: number | null
    districts?: districtsUncheckedCreateNestedManyWithoutRegionsInput
  }

  export type regionsCreateOrConnectWithoutWardsInput = {
    where: regionsWhereUniqueInput
    create: XOR<regionsCreateWithoutWardsInput, regionsUncheckedCreateWithoutWardsInput>
  }

  export type countriesUpsertWithoutWardsInput = {
    update: XOR<countriesUpdateWithoutWardsInput, countriesUncheckedUpdateWithoutWardsInput>
    create: XOR<countriesCreateWithoutWardsInput, countriesUncheckedCreateWithoutWardsInput>
    where?: countriesWhereInput
  }

  export type countriesUpdateToOneWithWhereWithoutWardsInput = {
    where?: countriesWhereInput
    data: XOR<countriesUpdateWithoutWardsInput, countriesUncheckedUpdateWithoutWardsInput>
  }

  export type countriesUpdateWithoutWardsInput = {
    iso?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nicename?: StringFieldUpdateOperationsInput | string
    iso3?: NullableStringFieldUpdateOperationsInput | string | null
    numcode?: NullableIntFieldUpdateOperationsInput | number | null
    phonecode?: IntFieldUpdateOperationsInput | number
    districts?: districtsUpdateManyWithoutCountriesNestedInput
    regions?: regionsUpdateManyWithoutCountriesNestedInput
  }

  export type countriesUncheckedUpdateWithoutWardsInput = {
    id?: IntFieldUpdateOperationsInput | number
    iso?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nicename?: StringFieldUpdateOperationsInput | string
    iso3?: NullableStringFieldUpdateOperationsInput | string | null
    numcode?: NullableIntFieldUpdateOperationsInput | number | null
    phonecode?: IntFieldUpdateOperationsInput | number
    districts?: districtsUncheckedUpdateManyWithoutCountriesNestedInput
    regions?: regionsUncheckedUpdateManyWithoutCountriesNestedInput
  }

  export type districtsUpsertWithoutWardsInput = {
    update: XOR<districtsUpdateWithoutWardsInput, districtsUncheckedUpdateWithoutWardsInput>
    create: XOR<districtsCreateWithoutWardsInput, districtsUncheckedCreateWithoutWardsInput>
    where?: districtsWhereInput
  }

  export type districtsUpdateToOneWithWhereWithoutWardsInput = {
    where?: districtsWhereInput
    data: XOR<districtsUpdateWithoutWardsInput, districtsUncheckedUpdateWithoutWardsInput>
  }

  export type districtsUpdateWithoutWardsInput = {
    district_name?: NullableStringFieldUpdateOperationsInput | string | null
    district_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    countries?: countriesUpdateOneWithoutDistrictsNestedInput
    general?: generalUpdateOneWithoutDistrictsNestedInput
    regions?: regionsUpdateOneWithoutDistrictsNestedInput
  }

  export type districtsUncheckedUpdateWithoutWardsInput = {
    district_name?: NullableStringFieldUpdateOperationsInput | string | null
    district_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type generalUpsertWithoutWardsInput = {
    update: XOR<generalUpdateWithoutWardsInput, generalUncheckedUpdateWithoutWardsInput>
    create: XOR<generalCreateWithoutWardsInput, generalUncheckedCreateWithoutWardsInput>
    where?: generalWhereInput
  }

  export type generalUpdateToOneWithWhereWithoutWardsInput = {
    where?: generalWhereInput
    data: XOR<generalUpdateWithoutWardsInput, generalUncheckedUpdateWithoutWardsInput>
  }

  export type generalUpdateWithoutWardsInput = {
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    region?: StringFieldUpdateOperationsInput | string
    regioncode?: IntFieldUpdateOperationsInput | number
    district?: StringFieldUpdateOperationsInput | string
    districtcode?: IntFieldUpdateOperationsInput | number
    ward?: StringFieldUpdateOperationsInput | string
    wardcode?: IntFieldUpdateOperationsInput | number
    street?: NullableStringFieldUpdateOperationsInput | string | null
    districts?: districtsUpdateManyWithoutGeneralNestedInput
    places?: placesUpdateManyWithoutGeneralNestedInput
    regions?: regionsUpdateManyWithoutGeneralNestedInput
  }

  export type generalUncheckedUpdateWithoutWardsInput = {
    id?: IntFieldUpdateOperationsInput | number
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    region?: StringFieldUpdateOperationsInput | string
    regioncode?: IntFieldUpdateOperationsInput | number
    district?: StringFieldUpdateOperationsInput | string
    districtcode?: IntFieldUpdateOperationsInput | number
    ward?: StringFieldUpdateOperationsInput | string
    wardcode?: IntFieldUpdateOperationsInput | number
    street?: NullableStringFieldUpdateOperationsInput | string | null
    districts?: districtsUncheckedUpdateManyWithoutGeneralNestedInput
    places?: placesUncheckedUpdateManyWithoutGeneralNestedInput
    regions?: regionsUncheckedUpdateManyWithoutGeneralNestedInput
  }

  export type regionsUpsertWithoutWardsInput = {
    update: XOR<regionsUpdateWithoutWardsInput, regionsUncheckedUpdateWithoutWardsInput>
    create: XOR<regionsCreateWithoutWardsInput, regionsUncheckedCreateWithoutWardsInput>
    where?: regionsWhereInput
  }

  export type regionsUpdateToOneWithWhereWithoutWardsInput = {
    where?: regionsWhereInput
    data: XOR<regionsUpdateWithoutWardsInput, regionsUncheckedUpdateWithoutWardsInput>
  }

  export type regionsUpdateWithoutWardsInput = {
    region_name?: NullableStringFieldUpdateOperationsInput | string | null
    region_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    districts?: districtsUpdateManyWithoutRegionsNestedInput
    countries?: countriesUpdateOneWithoutRegionsNestedInput
    general?: generalUpdateOneWithoutRegionsNestedInput
  }

  export type regionsUncheckedUpdateWithoutWardsInput = {
    region_name?: NullableStringFieldUpdateOperationsInput | string | null
    region_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    districts?: districtsUncheckedUpdateManyWithoutRegionsNestedInput
  }

  export type districtsCreateManyCountriesInput = {
    district_name?: string | null
    district_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    general_locations_id?: number | null
    region_id?: number | null
  }

  export type regionsCreateManyCountriesInput = {
    region_name?: string | null
    region_code: number
    is_coastal_area?: boolean | null
    area_from_map?: boolean | null
    coastal_area_type?: string | null
    general_locations_id?: number | null
  }

  export type wardsCreateManyCountriesInput = {
    ward_name?: string | null
    ward_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    district_id?: number | null
    region_id?: number | null
    general_locations_id?: number | null
  }

  export type districtsUpdateWithoutCountriesInput = {
    district_name?: NullableStringFieldUpdateOperationsInput | string | null
    district_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    general?: generalUpdateOneWithoutDistrictsNestedInput
    regions?: regionsUpdateOneWithoutDistrictsNestedInput
    wards?: wardsUpdateManyWithoutDistrictsNestedInput
  }

  export type districtsUncheckedUpdateWithoutCountriesInput = {
    district_name?: NullableStringFieldUpdateOperationsInput | string | null
    district_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    wards?: wardsUncheckedUpdateManyWithoutDistrictsNestedInput
  }

  export type districtsUncheckedUpdateManyWithoutCountriesInput = {
    district_name?: NullableStringFieldUpdateOperationsInput | string | null
    district_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type regionsUpdateWithoutCountriesInput = {
    region_name?: NullableStringFieldUpdateOperationsInput | string | null
    region_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    districts?: districtsUpdateManyWithoutRegionsNestedInput
    general?: generalUpdateOneWithoutRegionsNestedInput
    wards?: wardsUpdateManyWithoutRegionsNestedInput
  }

  export type regionsUncheckedUpdateWithoutCountriesInput = {
    region_name?: NullableStringFieldUpdateOperationsInput | string | null
    region_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
    districts?: districtsUncheckedUpdateManyWithoutRegionsNestedInput
    wards?: wardsUncheckedUpdateManyWithoutRegionsNestedInput
  }

  export type regionsUncheckedUpdateManyWithoutCountriesInput = {
    region_name?: NullableStringFieldUpdateOperationsInput | string | null
    region_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type wardsUpdateWithoutCountriesInput = {
    ward_name?: NullableStringFieldUpdateOperationsInput | string | null
    ward_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    districts?: districtsUpdateOneWithoutWardsNestedInput
    general?: generalUpdateOneWithoutWardsNestedInput
    regions?: regionsUpdateOneWithoutWardsNestedInput
  }

  export type wardsUncheckedUpdateWithoutCountriesInput = {
    ward_name?: NullableStringFieldUpdateOperationsInput | string | null
    ward_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    district_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type wardsUncheckedUpdateManyWithoutCountriesInput = {
    ward_name?: NullableStringFieldUpdateOperationsInput | string | null
    ward_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    district_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type wardsCreateManyDistrictsInput = {
    ward_name?: string | null
    ward_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    region_id?: number | null
    country_id?: number | null
    general_locations_id?: number | null
  }

  export type wardsUpdateWithoutDistrictsInput = {
    ward_name?: NullableStringFieldUpdateOperationsInput | string | null
    ward_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    countries?: countriesUpdateOneWithoutWardsNestedInput
    general?: generalUpdateOneWithoutWardsNestedInput
    regions?: regionsUpdateOneWithoutWardsNestedInput
  }

  export type wardsUncheckedUpdateWithoutDistrictsInput = {
    ward_name?: NullableStringFieldUpdateOperationsInput | string | null
    ward_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type wardsUncheckedUpdateManyWithoutDistrictsInput = {
    ward_name?: NullableStringFieldUpdateOperationsInput | string | null
    ward_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type districtsCreateManyGeneralInput = {
    district_name?: string | null
    district_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    region_id?: number | null
    country_id?: number | null
  }

  export type placesCreateManyGeneralInput = {
    id?: number
    place_name?: string | null
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    ward_id?: number | null
    district_id?: number | null
    region_id?: number | null
    country_id?: number | null
  }

  export type regionsCreateManyGeneralInput = {
    region_name?: string | null
    region_code: number
    is_coastal_area?: boolean | null
    area_from_map?: boolean | null
    coastal_area_type?: string | null
    country_id?: number | null
  }

  export type wardsCreateManyGeneralInput = {
    ward_name?: string | null
    ward_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    district_id?: number | null
    region_id?: number | null
    country_id?: number | null
  }

  export type districtsUpdateWithoutGeneralInput = {
    district_name?: NullableStringFieldUpdateOperationsInput | string | null
    district_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    countries?: countriesUpdateOneWithoutDistrictsNestedInput
    regions?: regionsUpdateOneWithoutDistrictsNestedInput
    wards?: wardsUpdateManyWithoutDistrictsNestedInput
  }

  export type districtsUncheckedUpdateWithoutGeneralInput = {
    district_name?: NullableStringFieldUpdateOperationsInput | string | null
    district_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    wards?: wardsUncheckedUpdateManyWithoutDistrictsNestedInput
  }

  export type districtsUncheckedUpdateManyWithoutGeneralInput = {
    district_name?: NullableStringFieldUpdateOperationsInput | string | null
    district_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type placesUpdateWithoutGeneralInput = {
    place_name?: NullableStringFieldUpdateOperationsInput | string | null
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    ward_id?: NullableIntFieldUpdateOperationsInput | number | null
    district_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type placesUncheckedUpdateWithoutGeneralInput = {
    id?: IntFieldUpdateOperationsInput | number
    place_name?: NullableStringFieldUpdateOperationsInput | string | null
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    ward_id?: NullableIntFieldUpdateOperationsInput | number | null
    district_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type placesUncheckedUpdateManyWithoutGeneralInput = {
    id?: IntFieldUpdateOperationsInput | number
    place_name?: NullableStringFieldUpdateOperationsInput | string | null
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    ward_id?: NullableIntFieldUpdateOperationsInput | number | null
    district_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type regionsUpdateWithoutGeneralInput = {
    region_name?: NullableStringFieldUpdateOperationsInput | string | null
    region_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    districts?: districtsUpdateManyWithoutRegionsNestedInput
    countries?: countriesUpdateOneWithoutRegionsNestedInput
    wards?: wardsUpdateManyWithoutRegionsNestedInput
  }

  export type regionsUncheckedUpdateWithoutGeneralInput = {
    region_name?: NullableStringFieldUpdateOperationsInput | string | null
    region_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    districts?: districtsUncheckedUpdateManyWithoutRegionsNestedInput
    wards?: wardsUncheckedUpdateManyWithoutRegionsNestedInput
  }

  export type regionsUncheckedUpdateManyWithoutGeneralInput = {
    region_name?: NullableStringFieldUpdateOperationsInput | string | null
    region_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type wardsUpdateWithoutGeneralInput = {
    ward_name?: NullableStringFieldUpdateOperationsInput | string | null
    ward_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    countries?: countriesUpdateOneWithoutWardsNestedInput
    districts?: districtsUpdateOneWithoutWardsNestedInput
    regions?: regionsUpdateOneWithoutWardsNestedInput
  }

  export type wardsUncheckedUpdateWithoutGeneralInput = {
    ward_name?: NullableStringFieldUpdateOperationsInput | string | null
    ward_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    district_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type wardsUncheckedUpdateManyWithoutGeneralInput = {
    ward_name?: NullableStringFieldUpdateOperationsInput | string | null
    ward_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    district_id?: NullableIntFieldUpdateOperationsInput | number | null
    region_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type districtsCreateManyRegionsInput = {
    district_name?: string | null
    district_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    general_locations_id?: number | null
    country_id?: number | null
  }

  export type wardsCreateManyRegionsInput = {
    ward_name?: string | null
    ward_code: number
    is_coastal_area?: boolean | null
    coastal_area_type?: string | null
    area_from_map?: boolean | null
    district_id?: number | null
    country_id?: number | null
    general_locations_id?: number | null
  }

  export type districtsUpdateWithoutRegionsInput = {
    district_name?: NullableStringFieldUpdateOperationsInput | string | null
    district_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    countries?: countriesUpdateOneWithoutDistrictsNestedInput
    general?: generalUpdateOneWithoutDistrictsNestedInput
    wards?: wardsUpdateManyWithoutDistrictsNestedInput
  }

  export type districtsUncheckedUpdateWithoutRegionsInput = {
    district_name?: NullableStringFieldUpdateOperationsInput | string | null
    district_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    wards?: wardsUncheckedUpdateManyWithoutDistrictsNestedInput
  }

  export type districtsUncheckedUpdateManyWithoutRegionsInput = {
    district_name?: NullableStringFieldUpdateOperationsInput | string | null
    district_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type wardsUpdateWithoutRegionsInput = {
    ward_name?: NullableStringFieldUpdateOperationsInput | string | null
    ward_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    countries?: countriesUpdateOneWithoutWardsNestedInput
    districts?: districtsUpdateOneWithoutWardsNestedInput
    general?: generalUpdateOneWithoutWardsNestedInput
  }

  export type wardsUncheckedUpdateWithoutRegionsInput = {
    ward_name?: NullableStringFieldUpdateOperationsInput | string | null
    ward_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    district_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type wardsUncheckedUpdateManyWithoutRegionsInput = {
    ward_name?: NullableStringFieldUpdateOperationsInput | string | null
    ward_code?: IntFieldUpdateOperationsInput | number
    is_coastal_area?: NullableBoolFieldUpdateOperationsInput | boolean | null
    coastal_area_type?: NullableStringFieldUpdateOperationsInput | string | null
    area_from_map?: NullableBoolFieldUpdateOperationsInput | boolean | null
    district_id?: NullableIntFieldUpdateOperationsInput | number | null
    country_id?: NullableIntFieldUpdateOperationsInput | number | null
    general_locations_id?: NullableIntFieldUpdateOperationsInput | number | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}