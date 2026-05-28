export function dedupeItems(items) {
  const seen = new Set();

  return items.filter((item) => {
    const key = item.link || item.id || item.title;

    if (!key || seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
}