import { Hono } from 'hono';
import { describeRoute } from 'hono-openapi';

const healthRoute = new Hono();

healthRoute.get(
  '/',
  describeRoute({
    summary: 'Health check',
    description: 'Returns service health info',
    responses: { 200: { description: 'OK' } },
  }),
  (ctx) => ctx.json({ success: true, data: { status: 'ok' } }),
);

export default healthRoute;