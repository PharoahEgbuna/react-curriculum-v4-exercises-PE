export default function filterChange(taskList, newFilter) {
  if (newFilter === 'all') {
    return taskList;
  } else if (newFilter === 'completed') {
    return taskList.filter((task) => task.completed);
  } else if (newFilter === 'pending') {
    return taskList.filter((task) => !task.completed);
  }
}
