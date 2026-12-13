import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  output: 'server',
  adapter: cloudflare({
    imageService: 'passthrough',
    // No images binding: the slice uses no image transforms.
    imagesBindingName: false,
  }),
  // No visitor sessions or accounts (master plan section 1). Disabling this also
  // stops the adapter from adding a Cloudflare KV session binding.
  session: false,
  devToolbar: { enabled: false },
  security: { checkOrigin: true },
  build: { inlineStylesheets: 'always' },
});
