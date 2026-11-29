const site = new URL(process.env.SITE_URL || "https://www.astronomers.in");
if (!["https:", "http:"].includes(site.protocol) || site.username || site.password) {
  throw new Error("SITE_URL must be an HTTP(S) URL without credentials");
}

const routes = ["/", "/kundli", "/pricing", "/book", "/astrologers", "/robots.txt", "/sitemap.xml"];
const results = await Promise.all(routes.map(async (route) => {
  try {
    const response = await fetch(new URL(route, site), { signal: AbortSignal.timeout(12_000), redirect: "manual", headers: { "Accept-Language": "en" } });
    await response.body?.cancel();
    const ok = response.ok && !response.headers.has("x-vercel-error");
    console.log(`${route} ${response.status}${ok ? "" : " (unexpected response)"}`);
    return ok;
  } catch {
    console.error(`${route} network failure or timeout`);
    return false;
  }
}));
if (results.includes(false)) process.exitCode = 1;
