import { useEffect, useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()),
  );

  function addToCart(products) {
    setCart([...cart, products]);
  }
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div>
      <div className="nav-main">
        <nav>
          <div className="logo">MyBrand</div>
          <input
            className="form-control me-2"
            type="search"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <ul className="nav">
            <li className="li">
              <Link to="/">Home</Link>
            </li>
            <li className="li">
              <Link to="/products">Products</Link>
            </li>
            <li className="li">
              <Link to="/about">About</Link>
            </li>
            <li className="li">
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="cart-body">
        <div className="cart">
          {filteredProducts.map((item) => (
            <li className="cart-list" key={item.id}>
              <h5 className="cart">{item.title}</h5>
              <img className="cart-img" src={item.image} alt="product image" />
              <span className="cart-price bi-currency-rupee">{item.price}</span>
              <button className="btn" onClick={() => addToCart(item)}>
                <i className="bi bi-cart-fill me-2"></i>Add to Cart
              </button>
            </li>
          ))}
        </div>
        <div>
          <h3>Cart Items: {cart.length}</h3>
          <h3>Total Price: {totalPrice.toFixed(2)}</h3>
        </div>
      </div>
    </div>
  );
}
