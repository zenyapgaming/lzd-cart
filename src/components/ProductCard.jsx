import { useState } from "react";

export default function ProductCard({ product, onAdd }) {
  const [quantity, setQuantity] = useState(1);

  function handleChange(e) {
    const value = parseInt(e.target.value, 10);
    setQuantity(Number.isNaN(value) ? 1 : Math.max(1, value));
  }

  return (
    <div className="card">
        <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>${product.price.toFixed(2)}</p>
      <div className="qty">
        <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>-</button>
        <input type="number" min="1" value={quantity} onChange={handleChange} />
        <button onClick={() => setQuantity((q) => q + 1)}>+</button>
      </div>
      <button
        onClick={() => {
          onAdd(product, quantity);
          setQuantity(1);
        }}
      >
        Add To Cart
      </button>
    </div>
  );
}