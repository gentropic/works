// Regenerate sw.js from @gcu/sw (../auditable/ext/sw) — run after engine or
// config changes: `node build-sw.mjs`. The generated sw.js is COMMITTED
// (vendor-as-copy): publish.yml runs without an auditable checkout, so the
// worker must already be in this repo.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeSw } from '../auditable/ext/sw/make.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));

const sw = makeSw({
  app: 'works',
  // Bump the version on cache-layout changes; content updates need no bump
  // (SWR byte-diff finds them). v4 = the @gcu/sw engine (was the hand-rolled v3).
  cache: 'works-shell-v4',
  precache: ['./', './index.html', './manifest.webmanifest', './icon.svg'],
  routes: [
    // The catalog must stay current (new packages), and a stale cached .gcupkg
    // would fail the catalog's fresh SRI check — network-first until .gcupkg
    // URLs become version-stamped (then: cache-first with maxEntries).
    { prefix: '/packages/', strategy: 'network-first' },
  ],
  navFallback: './index.html',
});

fs.writeFileSync(path.join(here, 'sw.js'), sw);
console.log(`Generated sw.js (${(sw.length / 1024).toFixed(1)} KB) from @gcu/sw`);
