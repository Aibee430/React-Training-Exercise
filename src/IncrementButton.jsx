export default function IncrementButton({ setCount }) {
  return <button onClick={() => setCount(c => c + 1)}>+</button>;
}
