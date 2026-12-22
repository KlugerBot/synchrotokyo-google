import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function serveNotebookPlugin(): Plugin {
  const middleware = (req: { url?: string }, res: { setHeader: (k: string, v: string) => void; end: (b: Buffer) => void }, next: () => void) => {
    if (req.url === '/download/RL4CO.ipynb') {
      const filePath = path.resolve(process.cwd(), 'RL4CO.ipynb');
      if (fs.existsSync(filePath)) {
        res.setHeader('Content-Type', 'application/x-ipynb+json');
        res.setHeader('Content-Disposition', 'attachment; filename="RL4CO.ipynb"');
        res.end(fs.readFileSync(filePath));
        return;
      }
    }
    next();
  };

  return {
    name: 'serve-rl4co-notebook',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), serveNotebookPlugin()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: true,
    hmr: false,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
  },
});
