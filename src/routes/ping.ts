import { Hono } from 'hono';
import { describeRoute } from 'hono-openapi';

const ping = new Hono();

ping.get(
  '/',
  describeRoute({ summary: 'Ping', description: 'Simple ping endpoint' }),
  (ctx) => ctx.json({ pong: 'pong' }),
);

export default ping;
