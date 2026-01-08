export default function DecrementButton({ setCount }) {
  return <button onClick={() => setCount(c => c - 1)}>-</button>;
}
