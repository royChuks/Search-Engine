class SearchRequest {
  constructor(queryParams) {
    this.query = queryParams.query.trim();
    this.category = queryParams.category || "all";
    this.sortBy = queryParams.sortBy || "relevance";
    this.sortOrder = queryParams.sortOrder || "desc";
    this.dateFrom = queryParams.dateFrom || null;
    this.dateTo = queryParams.dateTo || null;
    this.location = queryParams.location || "";
    this.minPrice = queryParams.minPrice !== undefined ? Number(queryParams.minPrice) : null;
    this.maxPrice = queryParams.maxPrice !== undefined ? Number(queryParams.maxPrice) : null;
    this.page = Number(queryParams.page || 1);
    this.limit = Number(queryParams.limit || 10);
  }

  getCacheKey() {
    return JSON.stringify({
      query: this.query.toLowerCase(),
      category: this.category,
      sortBy: this.sortBy,
      sortOrder: this.sortOrder,
      dateFrom: this.dateFrom,
      dateTo: this.dateTo,
      location: this.location.toLowerCase(),
      minPrice: this.minPrice,
      maxPrice: this.maxPrice,
      page: this.page,
      limit: this.limit,
    });
  }
}

module.exports = SearchRequest;
