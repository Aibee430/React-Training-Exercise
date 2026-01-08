import { useState } from "react";
import CounterDisplay from "./CounterDisplay";
import IncrementButton from "./IncrementButton";
import DecrementButton from "./DecrementButton";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <CounterDisplay count={count} />
      <IncrementButton setCount={setCount} />
      &nbsp;
      <DecrementButton setCount={setCount} />
    </div>
  );
}
