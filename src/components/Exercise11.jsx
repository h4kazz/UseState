import { useState } from "react"

export default function Exercise11() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <p>Count: {count}</p>
            <div className="flex flex-col gap-2 w-30">
                <button onClick={() => setCount(() => count + 1)} className="p-3 rounded-4xl bg-amber-200" disabled={count === 10}>Increment</button>
                <button onClick={() => setCount(() => count - 1)} className="p-3 rounded-4xl bg-amber-200" disabled={count === 0}>Decrement</button>
            </div>
        </div>
    );
}