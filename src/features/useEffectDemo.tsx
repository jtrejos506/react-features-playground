import React, { useEffect, useState } from "react";

/**
 * Demo of the useEffect hook.
 * Logs a message when count changes.
 */
const UseEffectDemo: React.FC = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(`Count changed to: ${count}`);
  }, [count]);

  return (
    <div>
      <h2>useEffect Hook Demo</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </div>
  );
};

export default UseEffectDemo;
