export default function TaskFilterButtons({ filter, setFilter }) {
  function handleVisibility(newFilter) {
    setFilter(newFilter);
  }

  return (
    <div>
      <button onClick={() => handleVisibility('all')}>All</button>
      <button onClick={() => handleVisibility('completed')}>Completed</button>
      <button onClick={() => handleVisibility('pending')}>Pending</button>
      <p>Current filter: {filter}</p>
    </div>
  );
}
