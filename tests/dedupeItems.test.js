import { dedupeItems } from "../src/core/dedupeItems.js";

describe("dedupeItems", () => {
  test("removes duplicate items", () => {
    const items = [
      {
        title: "Article 1",
        link: "https://example.com/1",
      },
      {
        title: "Duplicate Article",
        link: "https://example.com/1",
      },
      {
        title: "Article 2",
        link: "https://example.com/2",
      },
    ];

    const result = dedupeItems(items);

    expect(result).toHaveLength(2);
  });
});