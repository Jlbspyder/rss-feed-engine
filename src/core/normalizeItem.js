export function normalizeItem(item, source = {}) {
  return {
    id: item.guid || item.link || item.title,
    title: item.title || "Untitled",
    link: item.link || "",
    description: item.contentSnippet || item.summary || item.content || "",
    publishedAt: item.isoDate || item.pubDate || null,
    author: item.creator || item.author || "",
    imageUrl: extractImageUrl(item),
    source: {
      name: source.name || "Unknown Source",
      url: source.url || "",
      category: source.category || "general",
    },
  };
}

function extractImageUrl(item) {
  if (item.enclosure?.url) return item.enclosure.url;

  if (item.content) {
    const match = item.content.match(/<img[^>]+src="([^">]+)"/);
    if (match?.[1]) return match[1];
  }

  return "";
}