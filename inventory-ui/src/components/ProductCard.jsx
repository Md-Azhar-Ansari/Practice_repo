function ProductCard({ name, price, stock, onAdd, onRemove,
                       available = stock > 0, saving = false }) {
    return (
        <div style={{ border: "1px solid gray", padding: 15,
                      margin: 10, borderRadius: 8 }}>
            <h2>{name}</h2>
            <p>Price: Rs. {price}</p>
            <p>Stock: {stock}</p>
            <p style={{ color: available ? "green" : "red" }}>
                {available ? "In Stock" : "Out of Stock"}
            </p>
            <button onClick={onAdd} disabled={saving}>
                Add Stock
            </button>
            <button onClick={onRemove}
                    disabled={saving || stock === 0}>
                Remove Stock
            </button>
        </div>
    );
}
export default ProductCard;
