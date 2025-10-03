import { databaseConnectionConfig } from './db';
import drizzleConfig from '../../drizzle.config';
import postgres from 'postgres';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import { drizzle } from 'drizzle-orm/postgres-js';

/**
 * This script runs drizzle migrations. The intent is to run this file directly as an entrypoint,
 * it should not be imported into other files.
 */
async function main() {
  // console.log('connection string is: ', databaseConnectionConfig);
  const postgresClient = postgres({ ...databaseConnectionConfig, max: 1 });
  await migrate(drizzle(postgresClient), { migrationsFolder: drizzleConfig.out });
  await postgresClient.end();
}

main().catch((err) => {
  console.error('❌ Migration failed');
  console.error(err);
  process.exit(1);
});
