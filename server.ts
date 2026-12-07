import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveServerPort(): number {
  const portFlagIdx = process.argv.indexOf('--port');
  if (portFlagIdx !== -1 && process.argv[portFlagIdx + 1]) {
    const cliPort = Number(process.argv[portFlagIdx + 1]);
    if (Number.isInteger(cliPort) && cliPort > 0) return cliPort;
  }
  const envPort = Number(process.env.PORT);
  const nginxPort = Number(process.env.NGINX_PORT);
  if (
    Number.isInteger(envPort) &&
    envPort > 0 &&
    !(process.env.NODE_ENV !== 'production' && envPort === nginxPort)
  ) {
    return envPort;
  }
  const defaultPort = Number(process.env.DEFAULT_APP_PORT || 3000);
  return Number.isInteger(defaultPort) && defaultPort > 0 ? defaultPort : 3000;
}

const PORT = resolveServerPort();
const DATA_DIR = path.resolve(__dirname, 'data');
const DATA_UPLOAD_DIR = path.resolve(DATA_DIR, 'uploads');
const PUBLIC_UPLOAD_DIR = path.resolve(__dirname, 'public', 'uploads');
const CMS_FILE = path.resolve(DATA_DIR, 'cms-store.json');

fs.mkdirSync(DATA_UPLOAD_DIR, { recursive: true });
fs.mkdirSync(PUBLIC_UPLOAD_DIR, { recursive: true });

interface PublicCmsStore {
  campaigns: Record<string, unknown>[];
  clients: Record<string, unknown>[];
  portfolioVideos: Record<string, unknown>[];
  portfolioCreatives: Record<string, unknown>[];
  testimonials: Record<string, unknown>[];
  mindMapNodes: Record<string, unknown>[];
  teamInfo: Record<string, unknown> | null;
  siteSettings: Record<string, unknown> | null;
}

function emptyCmsStore(): PublicCmsStore {
  return {
    campaigns: [],
    clients: [],
    portfolioVideos: [],
    portfolioCreatives: [],
    testimonials: [],
    mindMapNodes: [],
    teamInfo: null,
    siteSettings: null,
  };
}

function readPublicCmsStore(): PublicCmsStore {
  try {
    if (!fs.existsSync(CMS_FILE)) return emptyCmsStore();
    const raw = JSON.parse(
      fs.readFileSync(CMS_FILE, 'utf8'),
    ) as Partial<PublicCmsStore>;
    const rawCampaigns = Array.isArray(raw.campaigns) ? raw.campaigns : [];
    return {
      campaigns: rawCampaigns.filter((c) => c && c.isDemo !== true),
      clients: Array.isArray(raw.clients) ? raw.clients : [],
      portfolioVideos: Array.isArray(raw.portfolioVideos)
        ? raw.portfolioVideos
        : [],
      portfolioCreatives: Array.isArray(raw.portfolioCreatives)
        ? raw.portfolioCreatives
        : [],
      testimonials: Array.isArray(raw.testimonials) ? raw.testimonials : [],
      mindMapNodes: Array.isArray(raw.mindMapNodes) ? raw.mindMapNodes : [],
      teamInfo:
        raw.teamInfo && typeof raw.teamInfo === 'object' ? raw.teamInfo : null,
      siteSettings:
        raw.siteSettings && typeof raw.siteSettings === 'object'
          ? raw.siteSettings
          : null,
    };
  } catch {
    return emptyCmsStore();
  }
}

const staticUploadOptions = {
  dotfiles: 'deny' as const,
  index: false,
  fallthrough: true,
  setHeaders: (res: express.Response) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  },
};

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  // Public read-only showcase content endpoint
  app.get('/api/cms', (_req, res) => {
    res.json(readPublicCmsStore());
  });

  // Serve /uploads from public/uploads first (Git/Vercel compatible), then fallback to data/uploads
  app.use(
    '/uploads',
    express.static(PUBLIC_UPLOAD_DIR, staticUploadOptions),
    express.static(DATA_UPLOAD_DIR, staticUploadOptions),
    (_req, res) => {
      res.setHeader('Cache-Control', 'no-store');
      res.status(404).end();
    },
  );

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0');
}

startServer().catch(() => {
  process.exit(1);
});
