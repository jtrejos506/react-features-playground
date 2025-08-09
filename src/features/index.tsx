import UseStateDemo from "./useStateDemo";
import UseEffectDemo from "./useEffectDemo";
import UseFormStatusDemo from "./useFormStatusDemo";
import UseOptimisticDemo from "./useOptimisticDemo";

export const featuresList = [
  {
    name: "useState Hook",
    component: UseStateDemo,
    description:
      "The useState hook lets you add state to functional components. It returns a stateful value and a function to update it.",
    docsUrl: "https://react.dev/reference/react/useState",
  },
  {
    name: "useEffect Hook",
    component: UseEffectDemo,
    description:
      "The useEffect hook lets you run side effects in functional components. You can control when it runs using dependency arrays.",
    docsUrl: "https://react.dev/reference/react/useEffect",
  },
  {
    name: "useFormStatus (React 19)",
    component: UseFormStatusDemo,
    description:
      "useFormStatus allows you to read the pending state of a form submission, enabling instant feedback for the user.",
    docsUrl: "https://react.dev/reference/react-dom/hooks/useFormStatus",
  },
  {
    name: "useOptimistic (React 19)",
    component: UseOptimisticDemo,
    description:
      "useOptimistic lets you show a temporary UI state before the server responds, giving the appearance of instant updates.",
    docsUrl: "https://react.dev/reference/react/useOptimistic",
  },
];
