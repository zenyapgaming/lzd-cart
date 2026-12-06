


import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      <h1>Welcome to LZD Cart</h1>
      <p>Browse our products and add what you like to your cart.</p>
      <Link to="/shop">Go to shop</Link>
    </div>
  );
}