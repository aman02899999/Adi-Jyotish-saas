const env = process.env;
let failures = 0;

async function json(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    redirect: "error",
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function check(name, required, run) {
  const missing = required.filter((key) => !env[key]);
  if (missing.length) {
    failures++;
    console.error(`${name}: missing ${missing.join(", ")}`);
    return;
  }

  try {
    await run();
    console.log(`${name}: verified destination ownership or access`);
  } catch {
    failures++;
    console.error(`${name}: could not verify configured destination. Check IDs, token access and provider settings.`);
  }
}

await check("Meta", ["META_GRAPH_API_VERSION", "META_PAGE_ID", "META_PAGE_ACCESS_TOKEN", "META_INSTAGRAM_ACCOUNT_ID"], async () => {
  if (!/^v\d+\.\d+$/.test(env.META_GRAPH_API_VERSION) || !/^\d+$/.test(env.META_PAGE_ID)) throw new Error("Invalid Meta configuration");
  const url = new URL(`https://graph.facebook.com/${env.META_GRAPH_API_VERSION}/${env.META_PAGE_ID}`);
  url.searchParams.set("fields", "id,instagram_business_account");
  const account = await json(url, { headers: { Authorization: `Bearer ${env.META_PAGE_ACCESS_TOKEN}` } });
  if (account.id !== env.META_PAGE_ID || account.instagram_business_account?.id !== env.META_INSTAGRAM_ACCOUNT_ID) {
    throw new Error("Unexpected Meta destination");
  }
});

await check("YouTube", ["YOUTUBE_CLIENT_ID", "YOUTUBE_CLIENT_SECRET", "YOUTUBE_REFRESH_TOKEN", "YOUTUBE_CHANNEL_ID"], async () => {
  const token = await json("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      client_id: env.YOUTUBE_CLIENT_ID,
      client_secret: env.YOUTUBE_CLIENT_SECRET,
      refresh_token: env.YOUTUBE_REFRESH_TOKEN,
      grant_type: "refresh_token",
    }),
  });
  if (typeof token.access_token !== "string") throw new Error("Missing access token");
  const channels = await json("https://www.googleapis.com/youtube/v3/channels?part=id&mine=true&maxResults=50", {
    headers: { Authorization: `Bearer ${token.access_token}` },
  });
  if (!channels.items?.some(({ id }) => id === env.YOUTUBE_CHANNEL_ID)) throw new Error("Unexpected YouTube destination");
});

process.exitCode = failures ? 1 : 0;
