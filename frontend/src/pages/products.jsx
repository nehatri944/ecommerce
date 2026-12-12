import React from "react";

function Products({ addToCart }) {
  const products = [
    {
      id: 1,
      name: "Smartphone",
      price: 15999,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
    },
    {
      id: 2,
      name: "Headphones",
      price: 1999,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
      id: 3,
      name: "Smart Watch",
      price: 2499,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    }
  ];

  return (
    <div className="products">
      <h1>Our Products</h1>

      <div className="product-list">
        {products.map((product) => (
          <div className="product" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>₹{product.price.toLocaleString("en-IN")}</p>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;