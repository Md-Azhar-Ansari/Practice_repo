import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ProductsPage from "./pages/ProductsPage";
import ProductForm from "./components/ProductForm";
import { getProducts, createProduct, updateProductStock }
    from "./services/productService";
function App() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [saving, setSaving] = useState(false);
    async function loadProducts(signal) {
        setLoading(true); setError(null);
        try {
            const data = await getProducts(signal);
            if (!signal?.aborted) setProducts(data);
        } catch (err) {
            if (!signal?.aborted) setError("Unable to load products");
        } finally {
            if (!signal?.aborted) setLoading(false);
        }
    }
    useEffect(() => {
        const controller = new AbortController();
        loadProducts(controller.signal);
        return () => controller.abort();
    }, []);
    async function addProduct(product) {
        if (saving) return false;
        setSaving(true); setError(null);
        try {
            const saved = await createProduct(product);
            setProducts(previous => [...previous, saved]);
            return true;
        } catch (err) {
            setError("Unable to save product");
            return false;
        } finally { setSaving(false); }
    }
    async function updateStock(id, change) {
        if (saving) return;
        const product = products.find(p => p.id === id);
        if (!product) return;
        setSaving(true); setError(null);
        try {
            const updated = await updateProductStock(id,
                Math.max(0, product.stock + change));
            setProducts(previous => previous.map(p =>
                p.id === id ? updated : p));
        } catch (err) {
            setError("Unable to update stock");
        } finally { setSaving(false); }
    }
    return (
        <BrowserRouter>
            <h1>CommerceHub Inventory</h1>
            <nav>
                <Link to="/">Dashboard</Link>{" | "}
                <Link to="/products">Products</Link>{" | "}
                <Link to="/add-product">Add Product</Link>
            </nav>
            <hr />
            {loading && <p>Loading products...</p>}
            {saving && <p>Saving changes...</p>}
            {error && <div style={{ color: "red" }}>
                <p>{error}</p>
                <button disabled={saving || loading}
                        onClick={() => loadProducts()}>
                    Reload Products
                </button>
            </div>}
            {!loading && <Routes>
                <Route path="/" element={<Dashboard products={products} />} />
                <Route path="/products" element={<ProductsPage
                    products={products} updateStock={updateStock}
                    saving={saving} />} />
                <Route path="/add-product" element={<ProductForm
                    onSave={addProduct} saving={saving} />} />
            </Routes>}
        </BrowserRouter>
    );
}
export default App;
