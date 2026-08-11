import TaskItem from './taskItem';
import { useState } from 'react';

export default function TaskFilterButtons({ taskList, filter, setFilter }) {
  const [visibleTasks, setVisibleTasks] = useState(taskList);

  function handleVisibilityChange(newFilter) {
    setFilter(newFilter);
    if (newFilter === 'all') {
      setVisibleTasks(taskList);
    } else if (newFilter === 'completed') {
      setVisibleTasks(taskList.filter((task) => task.completed));
    } else if (newFilter === 'pending') {
      setVisibleTasks(taskList.filter((task) => !task.completed));
    }
  }

  return (
    <div>
      <button onClick={() => handleVisibilityChange('all')}>All</button>
      <button onClick={() => handleVisibilityChange('completed')}>
        Completed
      </button>
      <button onClick={() => handleVisibilityChange('pending')}>Pending</button>
      <p>Current filter: {filter}</p>
      <ul>
        {visibleTasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}
