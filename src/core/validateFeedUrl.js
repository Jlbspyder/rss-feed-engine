export function validateFeedUrl(url) {
  if (!url || typeof url !== "string") {
    throw new Error("Feed URL is required");
  }

  let parsedUrl;

  try {
    parsedUrl = new URL(url);
  } catch {
    throw new Error("Invalid feed URL");
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    throw new Error("Feed URL must use HTTP or HTTPS");
  }

  return parsedUrl.toString();
}