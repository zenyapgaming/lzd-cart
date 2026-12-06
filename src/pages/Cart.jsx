import { useOutletContext } from "react-router-dom";

export default function Cart() {
  const { cart, setCart } = useOutletContext();

  function removeItem(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function changeQuantity(id, amount) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + amount } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  if (cart.length === 0) {
    return <h1>Your cart is empty</h1>;
  }

  return (
    <div>
      <h1>Cart</h1>
      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <span>{item.title}</span>
          <button onClick={() => changeQuantity(item.id, -1)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => changeQuantity(item.id, 1)}>+</button>
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}