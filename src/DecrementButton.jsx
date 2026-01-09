import { useCounter } from "./CounterContext";

export default function DecrementButton() {
  const { dispatch } = useCounter();
  return <button onClick={() => dispatch({ type: "decrement" })}>-</button>;
}
