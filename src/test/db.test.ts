import { describe, it, expect } from 'vitest';
import { db } from '@/db/db';
import { sql } from 'drizzle-orm';

describe('Database', () => {
    it('Connectivity', async () => {
        try {
            const rows = await db.execute(sql`SELECT 1 as value`);
            expect(Array.isArray(rows)).toBe(true);
            expect(rows.length).toBeGreaterThanOrEqual(1);
            expect(rows[0]).toHaveProperty('value');
        } catch (err) {
            throw err;
        }

    });
});
