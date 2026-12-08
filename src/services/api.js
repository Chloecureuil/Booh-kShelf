const BASE_URL = "https://openbookrank.com/api/v1";

export function getBookCover(slug) {
  return `https://openbookrank.com/covers/${slug}-m.webp`;
}

export async function getBooks(category="Fantasy") {
  const response = await fetch(`${BASE_URL}/rankings/${category}.json`);
  const data = await response.json();
  //console.log("Book:",data);
  return data.items;
}

export async function getBookDetails(slug) {
  const response = await fetch(`${BASE_URL}/books/${slug}.json`);
  const data = await response.json();
  return data;
}

export async function getCategories() {
  const response = await fetch(`${BASE_URL}/rankings/index.json`);
  const data = await response.json();
  console.log("Categories data:", data.categories.map((cat) => cat.name));
  return data.categories.map((cat) => cat.name);
}
