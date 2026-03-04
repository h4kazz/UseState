import { useState } from "react";

export default function Exercise3() {
    const [name, setName] = useState("");

    const handleChange = (e) => {
      setName(e.target.value)
    }

    return (
        <div>
            <input type="text" className="border p-3" value={name} onChange={handleChange}/>
            <p className="mt-3">Hello, {name}!</p>
        </div>
    );
}