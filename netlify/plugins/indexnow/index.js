// After a successful production deploy, tell IndexNow search engines (Bing, Yandex,
// Seznam, Naver, and others that share the protocol) which pages exist, so new and
// changed pages get crawled within hours instead of weeks. The key file lives in public/.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const HOST = 'joshuaspence.co';
const KEY = 'ca22336c59aee27696e13ec6d5dd75f3';

export const onSuccess = async ({ constants }) => {
  if (process.env.CONTEXT !== 'production') return;
  try {
    const xml = readFileSync(join(constants.PUBLISH_DIR, 'sitemap-0.xml'), 'utf8');
    const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
    });
    console.log(`IndexNow: sent ${urlList.length} URLs, status ${res.status}`);
  } catch (err) {
    // Never fail a deploy over this.
    console.log('IndexNow ping skipped:', err.message);
  }
};
