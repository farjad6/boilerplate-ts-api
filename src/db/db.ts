import postgres from 'postgres';
import { databaseConfig as dbConfig } from '@/config';
import { drizzle } from 'drizzle-orm/postgres-js';

type DatabaseConnectionConfig = {
  host: string;
  user: string;
  password: string;
  port: number;
  database: string;
};

export const databaseConnectionConfig: DatabaseConnectionConfig = {
  host: dbConfig.host,
  port: dbConfig.port,
  user: dbConfig.username,
  password: dbConfig.password,
  database: dbConfig.database,
};

const postgresClient = postgres(databaseConnectionConfig);

export const db = drizzle(postgresClient);

export type Database = typeof db;

export default db;