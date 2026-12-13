import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  accountId: 'YOUR_CLOUDFLARE_ACCOUNT_ID',
  worker: {
    name: 'pantrylabel',
    entrypoint: './src/worker.ts',
    compatibilityDate: '2026-11-30',
    domains: ['pantrylabel.com', 'www.pantrylabel.com'],
    assets: {
      runWorkerFirst: true,
      notFoundHandling: '404-page',
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        id: 'b6e25cad-d82f-4bcc-ae10-e1313661f0bb',
        name: 'pantrylabel-db',
      }),
      ADMIN_PASSWORD: bindings.secret(),
      SESSION_SECRET: bindings.secret(),
      RESEND_API_KEY: bindings.secret(),
      CREEM_WEBHOOK_SECRET: bindings.secret(),
    },
  },
});
