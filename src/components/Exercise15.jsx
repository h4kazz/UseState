import { useState } from "react";

export default function Exercise15() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([0]);

const increment = () => {
  const newCount = count + 1;
  setCount(newCount);
  setHistory(prev => [...prev, newCount]);
};

const decrement = () => {
  const newCount = count - 1;
  setCount(newCount);
  setHistory(prev => [...prev, newCount]);
};

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>

      <h3>History</h3>

      <ul>
        {history.map((value, index) => (
          <li key={index}>{value}</li>
        ))}
      </ul>
    </div>
  );
}