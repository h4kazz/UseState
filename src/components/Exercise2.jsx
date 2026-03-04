import { useState } from "react";

export default function Exercise2() {
    const [isOnline, setIsOnline] = useState(true);

    const handleClick = () => {
      setIsOnline((prev) => !prev)
    }

    return (
        <div className="flex flex-col gap-3">
            {isOnline ? <div className="size-80 bg-green-400">ONLINE</div> : <div className="size-80 bg-red-500">OFFLINE</div>}
            <button onClick={handleClick} className={`pg-3 rounded-4xl bg-blue-600 ${isOnline ? "bg-green-500" : "bg-red-800"}`}>{isOnline ? "ON" : "OFF"}</button>
        </div>
    );
}