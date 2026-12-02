import { useState } from "react";
function ProductForm({ onSave, saving = false }) {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    async function handleSubmit(e) {
        e.preventDefault();
        if (!name.trim() || price === "" || stock === "" ||
            !Number.isFinite(Number(price)) || Number(price) <= 0 ||
            !Number.isInteger(Number(stock)) || Number(stock) < 0) {
            alert("Enter valid product details");
            return;
        }
        const success = await onSave({
            name: name.trim(), price: Number(price), stock: Number(stock)
        });
        if (success) {
            setName(""); setPrice(""); setStock("");
        }
    }
    return (
        <form onSubmit={handleSubmit}>
            <h2>Add Product</h2>
            <input placeholder="Product name" value={name}
                   onChange={e => setName(e.target.value)} />
            <input type="number" step="0.01" placeholder="Price"
                   value={price} onChange={e => setPrice(e.target.value)} />
            <input type="number" placeholder="Stock" value={stock}
                   onChange={e => setStock(e.target.value)} />
            <button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save Product"}
            </button>
        </form>
    );
}
export default ProductForm;
