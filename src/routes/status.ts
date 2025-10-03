import { Hono } from 'hono';
import { describeRoute } from 'hono-openapi';

const status = new Hono();

status.get(
  '/',
  describeRoute({ summary: 'Status', description: 'Basic runtime status' }),
  (ctx) => ctx.json({ uptime: process.uptime(), memoryUsage: process.memoryUsage() }),
);

export default status;
