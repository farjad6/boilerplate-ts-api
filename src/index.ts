import { serve } from '@hono/node-server';
import app from '@/app';
import {PORT, appName} from '@/config';

serve({
  fetch: (req) => app.fetch(req),
  port: PORT,
}, (serverInfo) => {
  console.log(`${appName ?? 'verbo-craft'} listening on http://localhost:${PORT}`, serverInfo);
});

