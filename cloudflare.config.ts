import { bindings, defineConfig } from '@cloudflare/config/public';

export default defineConfig(() => ({
  worker: {
    name: 'nearkindly-local',
    compatibilityDate: '2026-12-01',
    compatibilityFlags: ['nodejs_compat'],
    env: {
      DB: bindings.d1({ id: '00000000-0000-4000-8000-00000000d1d1', name: 'nearkindly-local' }),
    },
  },
}));
