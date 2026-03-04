import { useState } from "react";

export default function Exercise4() {
    const [show, setShow] = useState(false);

    const handleClick = () => {
      setShow((prev) => !prev)
    }
    return (
        <div>
            <button className="p-3 bg-amber-400" onClick={handleClick}>{show ? "Hide" : "Show"}</button>
            {show ? <p>Content is visible</p> : <p>Content is hidden</p>}
        </div>
    );
}