import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { useCart } from "../context/CartContext";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    let mounted = true;
    api.get("/products")
      .then(res => { if (mounted) setProducts(res.data || []); })
      .catch(() => setError("Failed to load products"))
      .finally(() => setLoading(false));
    return () => { mounted = false; };
  }, []);

  if (loading) return <p style={{ padding: 16 }}>Loading...</p>;
  if (error)   return <p style={{ padding: 16, color: "crimson" }}>{error}</p>;

  return (
    <div style={{ padding: 16 }}>
      <h2>Products</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
        {products.map(p => (
          <div key={p._id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12 }}>
            <h3 style={{ margin: "0 0 8px" }}>{p.name}</h3>
            <p style={{ margin: "0 0 8px" }}>₹{p.price}</p>
            <p style={{ margin: "0 0 8px", fontSize: 12, opacity: 0.7 }}>{p.category}</p>
            <div style={{ display: "flex", gap: 8 }}>
              <Link to={`/product/${p._id}`} style={{ textDecoration: "none" }}>View</Link>
              <button onClick={() => addToCart(p)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
