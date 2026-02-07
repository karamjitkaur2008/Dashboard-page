import React, { useState, useRef, useEffect } from "react";

const PreviousValue = () => {
  const [count, setCount] = useState(0);

  // useRef to store the previous value
  const previousCount = useRef(0);

  useEffect(() => {
    previousCount.current = count;  // store current value
  }, [count]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>useRef Previous Value Example</h2>

      <input
        type="number"
        value={count}
        onChange={(e) => setCount(Number(e.target.value))}
        placeholder="Type a number..."
      />

      <h3>Current Value: {count}</h3>
      <h3>Previous Value: {previousCount.current}</h3>
    </div>
  );
};

export default PreviousValue;
