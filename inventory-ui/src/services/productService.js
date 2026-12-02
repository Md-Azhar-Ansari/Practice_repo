const BASE = import.meta.env.VITE_API_BASE_URL;
async function request(path, options = {}) {
    const response = await fetch(`${BASE}${path}`, options);
    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }
    return response.json();
}
export function getProducts(signal) {
    return request("/products/", { signal });
}
export function createProduct(product) {
    return request("/products/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
    });
}
export function updateProductStock(id, stock) {
    return request(`/products/${id}/`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stock })
    });
}
