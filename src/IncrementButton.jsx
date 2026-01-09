import { useCounter } from "./CounterContext";

export default function IncrementButton() {
  const { dispatch } = useCounter();
  return <button onClick={() => dispatch({ type: "increment" })}>+</button>;
}
