const cache = new Map();

export function getCache(key) {
  const cachedValue = cache.get(key);

  if (!cachedValue) {
    return null;
  }

  const isExpired = Date.now() > cachedValue.expiry;

  if (isExpired) {
    cache.delete(key);
    return null;
  }

  return cachedValue.data;
}

const FIVE_MINUTES = 1000 * 60 * 5;

export function setCache(key, data, cacheDuration = FIVE_MINUTES) {
  cache.set(key, {
    data,
    expiry: Date.now() + cacheDuration,
  });
}