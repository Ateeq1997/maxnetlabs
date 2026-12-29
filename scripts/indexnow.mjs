/**
 * npm run seo:indexnow
 *
 * Tells Bing and the other IndexNow search engines that the site's pages are
 * new or changed. Run it after each production deployment. It reads the LIVE
 * sitemap, so it does nothing useful before the site is online. Google does
 * not use IndexNow; submit the sitemap in Search Console for that.
 */
import { siteConfig } from "../src/data/site.ts";

// Public by design: the same key is served at /<key>.txt to prove ownership.
const KEY = "896b14f47db0859be9279118d699d869";
const { url } = siteConfig;

const keyFile = await fetch(`${url}/${KEY}.txt`);
if (!keyFile.ok || (await keyFile.text()).trim() !== KEY) {
  throw new Error(`${url}/${KEY}.txt is not live yet. Deploy first.`);
}

const sitemap = await (await fetch(`${url}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
if (!urlList.length) throw new Error("No pages found in the live sitemap.");

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(url).host,
    key: KEY,
    keyLocation: `${url}/${KEY}.txt`,
    urlList,
  }),
});
if (!response.ok) throw new Error(`IndexNow answered ${response.status}`);
console.log(`Submitted ${urlList.length} pages to IndexNow.`);
