const SearchRequest = require("../models/Search");
const { fetchExternalSearchData } = require("./extenalApiService");

const cache = new Map();
const CACHE_TTL_MS = 60 * 1000;

function scoreByRelevance(item, query) {
  const loweredQuery = query.toLowerCase();
  const text = `${item.title} ${item.description}`.toLowerCase();
  if (text === loweredQuery) {
    return 100;
  }
  if (text.includes(loweredQuery)) {
    return 80;
  }
  const terms = loweredQuery.split(/\s+/).filter(Boolean);
  const termMatches = terms.filter((term) => text.includes(term)).length;
  return termMatches * 20;
}

function applyFilters(items, search) {
  return items.filter((item) => {
    if (search.category !== "all" && item.category !== search.category) {
      return false;
    }
    if (search.location && !item.location.toLowerCase().includes(search.location.toLowerCase())) {
      return false;
    }
    if (search.minPrice !== null && item.price < search.minPrice) {
      return false;
    }
    if (search.maxPrice !== null && item.price > search.maxPrice) {
      return false;
    }
    if (search.dateFrom && item.date < search.dateFrom) {
      return false;
    }
    if (search.dateTo && item.date > search.dateTo) {
      return false;
    }
    return scoreByRelevance(item, search.query) > 0;
  });
}

function sortResults(items, search) {
  const orderMultiplier = search.sortOrder === "asc" ? 1 : -1;
  if (search.sortBy === "price") {
    return [...items].sort((a, b) => (a.price - b.price) * orderMultiplier);
  }
  if (search.sortBy === "rating") {
    return [...items].sort((a, b) => (a.rating - b.rating) * orderMultiplier);
  }
  if (search.sortBy === "date") {
    return [...items].sort((a, b) => a.date.localeCompare(b.date) * orderMultiplier);
  }
  return [...items].sort(
    (a, b) => (scoreByRelevance(b, search.query) - scoreByRelevance(a, search.query)) * orderMultiplier
  );
}

async function search(searchParams) {
  const request = new SearchRequest(searchParams);
  const key = request.getCacheKey();
  const now = Date.now();
  const cached = cache.get(key);

  if (cached && now - cached.timestamp < CACHE_TTL_MS) {
    return { ...cached.payload, cached: true };
  }

  const allData = await fetchExternalSearchData();
  const filtered = applyFilters(allData, request);
  const sorted = sortResults(filtered, request);

  const start = (request.page - 1) * request.limit;
  const paginated = sorted.slice(start, start + request.limit);
  const totalPages = Math.max(1, Math.ceil(sorted.length / request.limit));

  const payload = {
    success: true,
    cached: false,
    query: request.query,
    filters: {
      category: request.category,
      sortBy: request.sortBy,
      sortOrder: request.sortOrder,
      dateFrom: request.dateFrom,
      dateTo: request.dateTo,
      location: request.location,
      minPrice: request.minPrice,
      maxPrice: request.maxPrice,
    },
    pagination: {
      page: request.page,
      limit: request.limit,
      totalResults: sorted.length,
      totalPages,
      hasNextPage: request.page < totalPages,
      hasPrevPage: request.page > 1,
    },
    results: paginated,
  };

  cache.set(key, { timestamp: now, payload });
  return payload;
}

module.exports = { search };
