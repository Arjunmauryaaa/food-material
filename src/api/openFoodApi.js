const BASE_URL = "https://world.openfoodfacts.org";

export async function searchProducts(name) {
  const res = await fetch(
    `${BASE_URL}/cgi/search.pl?search_terms=${name}&json=true&page_size=20`
  );
  return res.json();
}

export async function getProductByBarcode(barcode) {
  const res = await fetch(
    `${BASE_URL}/api/v0/product/${barcode}.json`
  );
  return res.json();
}

export async function getProductsByCategory(category) {
  const res = await fetch(
    `${BASE_URL}/category/${category}.json`
  );
  return res.json();
}
