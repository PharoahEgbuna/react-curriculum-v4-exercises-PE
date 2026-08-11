export default function Child({ incrementFunc }) {
  return (
    <button
      onClick={() => {
        incrementFunc();
      }}
    >
      Increment Counter
    </button>
  );
}
