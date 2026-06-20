import createCache from '@emotion/cache';

// Prepend MUI/emotion styles so that Bootstrap's CSS (imported in _app)
// can override them where needed and MUI's classes win the cascade
// over Bootstrap defaults in a predictable way.
export default function createEmotionCache() {
  return createCache({ key: 'mui', prepend: true });
}
