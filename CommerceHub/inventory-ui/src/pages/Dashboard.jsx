function Dashboard({ products }) {
    const inStock = products.filter(p => p.stock > 0).length;
    return (
        <div>
            <h2>Dashboard</h2>
            <p>Total Products: {products.length}</p>
            <p>In Stock: {inStock}</p>
            <p>Out of Stock: {products.length - inStock}</p>
        </div>
    );
}
export default Dashboard;
