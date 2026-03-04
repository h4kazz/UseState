import { useState } from "react";

export default function Exercise6() {
  const [counters, setCounters] = useState({
    counter1: 0,
    counter2: 0,
  });

  const updateCounter = (key, amount) => {
    setCounters((prev) => ({
      ...prev,
      [key]: prev[key] + amount,
    }));
  };

    const resetCounters = () => {
      setCounters({
          counter1: 0,
          counter2: 0
      });
    };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <div>
          <p>
            Counter 1: <span className="font-bold">{counters.counter1}</span>
          </p>
          <div className="flex flex-col gap-2">
            <button
              className="p-2 bg-red-400 rounded-2xl"
              onClick={() => updateCounter("counter1", 1)}
            >
              Increment
            </button>
            <button
              className="p-2 bg-red-400 rounded-2xl"
              onClick={() => updateCounter("counter1", -1)}
            >
              Decrement
            </button>
          </div>
        </div>
        <div>
          <p>
            Counter 2: <span className="font-bold">{counters.counter2}</span>
          </p>
          <div className="flex flex-col gap-2">
            <button
              className="p-2 bg-red-400 rounded-2xl"
              onClick={() => updateCounter("counter2", 1)}
            >
              Increment
            </button>
            <button
              className="p-2 bg-red-400 rounded-2xl"
              onClick={() => updateCounter("counter2", -1)}
            >
              Decrement
            </button> 
          </div>
        </div>
      </div>
      <button className="p-2 bg-red-400 rounded-2xl"
      onClick={resetCounters}
      >
        Reset both counters
      </button>
    </div>
  );
}
