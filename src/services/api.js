const BASE_URL = "https://openbookrank.com/api/v1";

export function getBookCover(slug) {
  return `https://openbookrank.com/covers/${slug}-m.webp`;
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json();
}

export async function getBooks(category = "fantasy") {
  const data = await fetchJson(
    `${BASE_URL}/rankings/${encodeURIComponent(category)}.json`
  );
  return Array.isArray(data.items) ? data.items : [];
}

export async function getBookDetails(slug) {
  return fetchJson(`${BASE_URL}/books/${encodeURIComponent(slug)}.json`);
}

export async function getCategories() {
  const data = await fetchJson(`${BASE_URL}/rankings/index.json`);
  return Array.isArray(data.categories)
    ? data.categories.map((category) => ({
        name: category.name,
        slug: category.category,
      }))
    : [];
}
