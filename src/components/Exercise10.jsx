import { useState } from "react";

export default function Exercise10() {
  const [color, setColor] = useState("");

  const handleChange = (e) => {
    setColor(e.target.value);
  };

  return (
    <>
      <div>
        <div>
            <label htmlFor="color"></label>
            <select name="color" id="color" onChange={handleChange} className="border">
                <option value="">Select...</option>
                <option value="#F54927">Red</option>
                <option value="#2735F5">Blue</option>
                <option value="#00C247">Green</option>
            </select>
        </div>
        <div className="size-30" style={{background: color}}></div>
      </div>
    </>
  );
}
