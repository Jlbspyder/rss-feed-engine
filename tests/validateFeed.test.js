import { validateFeedUrl } from "../src/core/validateFeedUrl.js";

describe("validateFeedUrl", () => {
  test("returns valid URL", () => {
    const url = "https://techcrunch.com/feed/";

    expect(validateFeedUrl(url)).toBe(url);
  });

  test("throws error for invalid URL", () => {
    expect(() => {
      validateFeedUrl("invalid-url");
    }).toThrow("Invalid feed URL");
  });
});