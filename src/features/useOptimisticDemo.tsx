import React, { useState, useOptimistic, startTransition } from "react";

/**
 * Demo for the `useOptimistic` hook in React 19.
 */
const UseOptimisticDemo: React.FC = () => {
  const [messages, setMessages] = useState<string[]>([]);
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (currentMessages, newMessage: string) => [...currentMessages, newMessage]
  );

  const sendMessage = async (text: string) => {
    // Wrap optimistic update in a transition
    startTransition(() => {
      addOptimisticMessage(text);
    });

    // Simulate server delay
    await new Promise((res) => setTimeout(res, 1500));

    // Commit the actual message to state
    setMessages((msgs) => [...msgs, text]);
  };

  return (
    <div>
      <h2>useOptimistic Demo (React 19)</h2>
      <ul>
        {optimisticMessages.map((msg, i) => (
          <li key={i}>{msg}</li>
        ))}
      </ul>
      <button onClick={() => sendMessage(`Message ${messages.length + 1}`)}>
        Send Message
      </button>
    </div>
  );
};

export default UseOptimisticDemo;
