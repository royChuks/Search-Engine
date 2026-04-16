const sampleResults = [
  {
    id: "1",
    title: "JavaScript: The Definitive Guide",
    description: "Comprehensive guide to modern JavaScript development.",
    category: "books",
    price: 39.99,
    rating: 4.7,
    location: "New York, USA",
    date: "2025-03-10",
  },
  {
    id: "2",
    title: "Top JavaScript Framework Trends",
    description: "Latest article covering frontend ecosystem trends.",
    category: "articles",
    price: 0,
    rating: 4.4,
    location: "London, UK",
    date: "2025-06-21",
  },
  {
    id: "3",
    title: "TypeScript Crash Course",
    description: "Hands-on product bundle for TypeScript projects.",
    category: "products",
    price: 19.5,
    rating: 4.2,
    location: "Berlin, Germany",
    date: "2024-12-01",
  },
  {
    id: "4",
    title: "Building Scalable Node APIs",
    description: "Article on architecture and performance for Node.js.",
    category: "articles",
    price: 0,
    rating: 4.8,
    location: "Bangalore, India",
    date: "2026-01-15",
  },
  {
    id: "5",
    title: "Clean Code Handbook",
    description: "Book focused on software craftsmanship practices.",
    category: "books",
    price: 24.99,
    rating: 4.6,
    location: "Toronto, Canada",
    date: "2025-08-08",
  },
];

async function fetchExternalSearchData() {
  return sampleResults;
}

module.exports = { fetchExternalSearchData };
