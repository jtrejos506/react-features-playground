// import React, { experimental_useFormStatus as useFormStatus } from "react";
import { useFormStatus } from "react-dom";

/**
 * Submit button that reacts to the form's pending state.
 */
const SubmitButton: React.FC = () => {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Submitting..." : "Submit"}
    </button>
  );
};

/**
 * Demo form using `useFormStatus`.
 */
const UseFormStatusDemo: React.FC = () => {
  const handleAction = async (formData: FormData) => {
    await new Promise((res) => setTimeout(res, 1500)); // Simulate server work
    alert(`Submitted: ${formData.get("name")}`);
  };

  return (
    <div>
      <h2>useFormStatus Demo (React 19)</h2>
      <form action={handleAction}>
        <input name="name" placeholder="Your name" />
        <SubmitButton />
      </form>
    </div>
  );
};

export default UseFormStatusDemo;
