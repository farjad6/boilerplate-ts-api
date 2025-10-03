import { get } from 'env-var';
import dotenv from 'dotenv';

dotenv.config();

export const appName = get('APP_NAME').default('boilerplate-ts-api').asString();
export const baseUrl = get('BASE_URL').default('http://localhost:3000').asString();
export const PORT = get('PORT').default('3000').asIntPositive();

export const databaseConfig = Object.freeze({
  host: get('DB_HOST').default('localhost').asString(),
  port: get('DB_PORT').default('5432').asIntPositive(),
  username: get('DB_USERNAME').default('dbuser').asString(),
  password: get('DB_PASSWORD').default('').asString(),
  database: get('DB_NAME').default('app').asString(),
  ssl: get('DB_SSL').default('false').asBool(),
});