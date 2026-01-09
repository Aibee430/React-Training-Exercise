
import { useCounter } from "./CounterContext";

export default function DecrementButton() {
  const { setCount } = useCounter();
  return <button onClick={() => setCount(c => c - 1)}>-</button>;
}
