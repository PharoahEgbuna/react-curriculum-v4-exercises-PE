import UserProfile from './src/components/userProfile';
import TaskFilterButtons from './src/components/taskFilterButtons';
import TaskItem from './src/components/taskItem';
import filterChange from './src/utils/VisibilityChanger';
import UseTaskList from './src/hooks/useTaskList';
import { useState } from 'react';

export default function StudentWork() {
  const [filter, setFilter] = useState('all');

  const user = 'Student';

  let { tasks, loading } = UseTaskList();

  if (loading) {
    return <p>Loading tasks...</p>;
  }

  return (
    <div>
      <UserProfile user={user} />
      <TaskFilterButtons
        taskList={tasks}
        filter={filter}
        setFilter={setFilter}
      />
      <ul>
        {filterChange(tasks, filter).map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}
