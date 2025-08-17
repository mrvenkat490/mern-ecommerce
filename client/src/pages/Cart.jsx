import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { items, total, updateQty, removeItem, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div style={{ padding: 16 }}>
        <h2>Your Cart</h2>
        <p>Cart is empty.</p>
        <Link to="/">Go shopping →</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Your Cart</h2>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th align="left">Product</th>
              <th align="right">Price</th>
              <th align="center">Qty</th>
              <th align="right">Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item._id} style={{ borderTop: "1px solid #eee" }}>
                <td>{item.name}</td>
                <td align="right">₹{item.price}</td>
                <td align="center">
                  <input
                    type="number"
                    min={1}
                    value={item.qty}
                    onChange={(e) => updateQty(item._id, Number(e.target.value))}
                    style={{ width: 60 }}
                  />
                </td>
                <td align="right">₹{item.price * item.qty}</td>
                <td align="right">
                  <button onClick={() => removeItem(item._id)}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr style={{ borderTop: "2px solid #ddd" }}>
              <td></td>
              <td></td>
              <td align="right"><strong>Total:</strong></td>
              <td align="right"><strong>₹{total}</strong></td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <Link to="/">Continue Shopping</Link>
        <button onClick={clearCart}>Clear Cart</button>
      </div>
    </div>
  );
}
