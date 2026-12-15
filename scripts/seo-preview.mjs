import { previewRedirects } from './seo-routes.mjs';
export default {
  appType: 'mpa',
  plugins: [{
    name: 'sak-redirects',
    configurePreviewServer(server) { previewRedirects({ server }); }
  }]
};
