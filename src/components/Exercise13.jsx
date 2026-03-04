import { useState } from "react";
import { products } from "../data/data";

export default function Exercise13() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const totalCost = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <div>
        <div>
          <p>Items in cart: {cart.length}</p>
          <p>Total cost: ${totalCost}</p>
          <button onClick={() => setCart([])}>Clear cart</button>
        </div>
        <div>
          {products.map((product) => (
            <div key={product.id} className="bg-amber-300 flex flex-col gap-2">
              <p>{product.name}</p>
              <p>${product.price}</p>
              <button
                className="bg-blue-300 hover:cursor-pointer"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
