export default function SnackList() {
  const snackList = [
    { name: 'Reese Peanut Butter Cups', rank: 3 },
    { name: 'Cheddar Popcorn', rank: 2 },
    { name: 'Kettle Barbeque Chips', rank: 1 },
  ];

  const sortedSnacks = snackList.toSorted((a, b) => a.rank - b.rank);

  return (
    <ol>
      {sortedSnacks.map((snack) => (
        <li key={snack.rank}>{snack.name}</li>
      ))}
    </ol>
  );
}
