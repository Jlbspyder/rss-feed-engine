import { fetchFeed } from "./fetchFeed.js";
import { parseFeed } from "./parseFeed.js";
import { normalizeItem } from "./normalizeItem.js";
import { dedupeItems } from "./dedupeItems.js";
import { getCache, setCache } from "../cache/memoryCache.js";

export async function aggregateFeeds({
  feeds = [],
  limit = 50,
  category,
} = {}) {
  const cacheKey = `feeds:${category || "all"}:${limit}`;

  const cachedData = getCache(cacheKey);

  if (cachedData) {
    return cachedData;
  }
  const selectedFeeds = category
    ? feeds.filter((feed) => feed.category === category)
    : feeds;

  const results = await Promise.allSettled(
    selectedFeeds.map(async (source) => {
      const xml = await fetchFeed(source.url);
      const parsedFeed = await parseFeed(xml);

      return {
        feed: {
          title: parsedFeed.title,
          description: parsedFeed.description,
          link: parsedFeed.link,
          category: source.category,
        },

        items: parsedFeed.items.map((item) =>
          normalizeItem(item, {
            name: source.name || parsedFeed.title,
            url: source.url,
            category: source.category,
          }),
        ),
      };
    }),
  );

  const successfulFeeds = results
    .filter((result) => result.status === "fulfilled")
    .map((result) => result.value);

  const feedsMetadata = successfulFeeds.map((feed) => feed.feed);

  const successfulItems = successfulFeeds.flatMap((feed) => feed.items);
 
  const errors = results
    .filter((result) => result.status === "rejected")
    .map((result) => result.reason.message);

  const items = dedupeItems(successfulItems)
    .sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0))
    .slice(0, limit);

  const response = {
    count: items.length,
    failedFeeds: errors.length,
    errors,
    items,
    feeds: feedsMetadata,
  };

  setCache(cacheKey, response);

  return response;
}
