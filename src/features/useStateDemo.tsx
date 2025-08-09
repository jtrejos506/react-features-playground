import React, { useState } from "react";

/**
 * Demo of the useState hook.
 * Allows incrementing a counter.
 */
const UseStateDemo: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>useState Hook Demo</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </div>
  );
};

export default UseStateDemo;
