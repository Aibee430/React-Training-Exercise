
import { useCounter } from "./CounterContext";

export default function CounterDisplay() {
  const { count } = useCounter();
  return <h2>Count: {count}</h2>;
}
