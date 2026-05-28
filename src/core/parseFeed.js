import Parser from "rss-parser";

const parser = new Parser();

export async function parseFeed(xml) {
  try {
    const feed = await parser.parseString(xml);

    return {
      title: feed.title || "Untitled Feed",
      description: feed.description || "",
      link: feed.link || "",
      items: feed.items || [],
    };
  } catch {
    throw new Error("Unable to parse RSS feed");
  }
}