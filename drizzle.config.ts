import { Config } from 'drizzle-kit';
import { databaseConnectionConfig } from '@/db/db';

export default {
    dialect: 'postgresql',
    schema: './src/db/schema/*',
    out: './src/db/migration',
    breakpoints: true,
    dbCredentials: {
        ...databaseConnectionConfig,
        ssl: 'prefer',
    },
} satisfies Config;
