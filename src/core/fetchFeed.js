import { validateFeedUrl } from "./validateFeedUrl.js";

export async function fetchFeed(url) {
  const validUrl = validateFeedUrl(url);

  try {
    const response = await fetch(validUrl, {
      headers: {
        "User-Agent": "RSS Feed Engine",
        Accept: "application/rss+xml, application/xml, text/xml",
      },
    });

    if (!response.ok) {
      throw new Error(`Feed request failed: ${response.status}`);
    }

    return await response.text();
  } catch {
    throw new Error("Unable to fetch RSS feed");
  }
}