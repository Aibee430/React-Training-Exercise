
import { CounterProvider } from "./CounterContext";
import CounterDisplay from "./CounterDisplay";
import IncrementButton from "./IncrementButton";
import DecrementButton from "./DecrementButton";

export default function App() {
  return (
    <CounterProvider>
      <CounterDisplay />
      <IncrementButton />
      &nbsp;
      <DecrementButton />
    </CounterProvider>
  );
}
