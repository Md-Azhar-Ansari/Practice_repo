import { useState } from "react";
import ProductCard from "../components/ProductCard";
function ProductsPage({ products, updateStock, saving = false }) {
    const [query, setQuery] = useState("");
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()));
    return (
        <div>
            <h2>Products</h2>
            <input value={query} placeholder="Search products"
                   onChange={e => setQuery(e.target.value)} />
            {filtered.length === 0 && <p>No products found</p>}
            {filtered.map(p => <ProductCard key={p.id} {...p}
                saving={saving}
                onAdd={() => updateStock(p.id, 1)}
                onRemove={() => updateStock(p.id, -1)} />)}
        </div>
    );
}
export default ProductsPage;
