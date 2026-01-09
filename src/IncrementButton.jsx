
import { useCounter } from "./CounterContext";

export default function IncrementButton() {
  const { setCount } = useCounter();
  return <button onClick={() => setCount(c => c + 1)}>+</button>;
}
