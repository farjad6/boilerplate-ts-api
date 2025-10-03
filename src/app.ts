import { Hono } from 'hono';
import { openAPIRouteHandler } from 'hono-openapi';
import { Scalar } from '@scalar/hono-api-reference';
import { z } from 'zod';

import health from '@/routes/health';
import ping from '@/routes/ping';
import status from '@/routes/status';
import { appName } from '@/config';

const app = new Hono();

app.get('/', (c) => c.html(`<h1>Welcome to ${appName}</h1>`));
app.route('/health', health);
app.route('/ping', ping);
app.route('/status', status);

app.get('/openapi', openAPIRouteHandler(app, {
  documentation: {
    info: { title: `${appName} API`, version: '0.0.1', description: `${appName} backend` },
    servers: [{ url: 'http://localhost:3000', description: 'local' }],
  },
}));

app.get(
  '/docs',
  Scalar(() => ({
    title: `${appName} API`,
    url: '/openapi',
  })),
);

app.onError((err, c) => {
  if (err instanceof z.ZodError) {
    return c.json({ error: err.issues }, 400);
  }
  console.error('Unhandled error:', err);
  return c.json({ error: 'Internal Server Error' }, 500);
});

export default app;

