import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import { config } from './config.js';
import { mailEnabled } from './lib/mailer.js';
import { applySocialMeta } from './lib/socialMeta.js';
import contentRoutes from './routes/content.js';
import enquiryRoutes from './routes/enquiries.js';
import { products } from './data/products.js';

const app = express();

app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        'img-src': ["'self'", 'data:', 'blob:'],
        'frame-src': ["'self'", 'https://www.google.com', 'https://maps.google.com'],
        'upgrade-insecure-requests': null,
      },
    },
    crossOriginEmbedderPolicy: false,
    // Preview fetchers load the share image from outside this site.
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  }),
);
app.use(compression());
app.use(express.json({ limit: '20kb' }));

app.use(
  '/api',
  cors({
    origin(origin, callback) {
      if (!origin || config.corsOrigins.includes(origin)) return callback(null, true);
      callback(null, false);
    },
  }),
);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: Math.round(process.uptime()), mail: mailEnabled });
});
app.use('/api', contentRoutes);
app.use('/api/enquiries', enquiryRoutes);

app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Not found' });
});

const sitemapPaths = [
  '/',
  '/about',
  '/products',
  '/manufacturing',
  '/projects',
  '/resources',
  '/contact',
  ...products.map((product) => `/products/${product.slug}`),
];

app.get('/sitemap.xml', (req, res) => {
  const urls = sitemapPaths.map((p) => `  <url><loc>${config.siteUrl}${p}</loc></url>`).join('\n');
  res
    .type('application/xml')
    .send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
});

// In production the server also hosts the built React app.
const indexHtml = path.join(config.clientDist, 'index.html');
if (fs.existsSync(indexHtml)) {
  app.use(
    '/static',
    express.static(path.join(config.clientDist, 'static'), { maxAge: '1y', immutable: true }),
  );
  app.use(express.static(config.clientDist, { maxAge: '1h', index: false }));
  app.get('/{*splat}', (req, res) => {
    const html = applySocialMeta(fs.readFileSync(indexHtml, 'utf8'), req.path, req.query);
    res.set('Cache-Control', 'no-cache');
    res.type('html').send(html);
  });
} else {
  app.get('/', (req, res) => {
    res.type('text').send('KEE API is running. Start the client with `npm run dev`, or run `npm run build` to serve the site from here.');
  });
}

app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON body' });
  }
  console.error(error);
  res.status(500).json({ error: 'Something went wrong on our side. Please try again.' });
});

app.listen(config.port, () => {
  console.log(`KEE server listening on http://localhost:${config.port}`);
  console.log(`Enquiry email: ${mailEnabled ? 'enabled' : 'disabled (stored in server/storage only)'}`);
});
