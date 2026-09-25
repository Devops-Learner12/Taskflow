import TaskItem from './TaskItem.jsx';

function TaskList({ tasks, filter, toggleTask, editTask, deleteTask }) {
  const emptyMessages = {
    All: {
      title: 'No tasks yet',
      message: 'Add your first task above and start organizing your day.',
    },
    Active: {
      title: 'No active tasks',
      message: 'Nice work. You have no unfinished tasks in this view.',
    },
    Completed: {
      title: 'No completed tasks',
      message: 'Completed tasks will appear here after you check them off.',
    },
  };

  if (tasks.length === 0) {
    const message = emptyMessages[filter];

    return (
      <div className="empty-state">
        <div className="empty-state-icon" aria-hidden="true">✓</div>
        <h3>{message.title}</h3>
        <p>{message.message}</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          editTask={editTask}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;
