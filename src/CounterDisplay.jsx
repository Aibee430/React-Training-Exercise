import { useCounter } from "./CounterContext";

export default function CounterDisplay() {
  const { state } = useCounter();
  return <h2>Count: {state.count}</h2>;
}
