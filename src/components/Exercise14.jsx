import { useState } from "react";

export default function Exercise14() {
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");

  const discountedPrice =
    Number(price) - (Number(price) * Number(discount)) / 100;

  return (
    <>
      <div>
        <div>
            <label>Price: </label>
            <input type="text" value={price} onChange={(e) => setPrice(e.target.value)} className="border"/>
        </div>
        <div>
            <label>Discount (%): </label>
            <input type="text" value={discount} onChange={(e) => setDiscount(e.target.value)} className="border"/>
        </div>
        <p>Discounted price: ${discountedPrice}</p>
      </div>
    </>
  );
}
