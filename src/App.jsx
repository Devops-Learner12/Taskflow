import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskStats from './components/TaskStats.jsx';
import TaskFilter from './components/TaskFilter.jsx';
import TaskList from './components/TaskList.jsx';

const STORAGE_KEY = 'taskflow-tasks';

function loadSavedTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    if (!savedTasks) return [];

    const parsedTasks = JSON.parse(savedTasks);
    return Array.isArray(parsedTasks) ? parsedTasks : [];
  } catch {
    return [];
  }
}

function App() {
  const [tasks, setTasks] = useState(loadSavedTasks);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title, category) => {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      category,
      completed: false,
    };

    setTasks((currentTasks) => [newTask, ...currentTasks]);
  };

  const toggleTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const editTask = (taskId, title, category) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, title, category } : task,
      ),
    );
  };

  const deleteTask = (taskId) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'Active') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter((task) => task.completed).length;
  const remainingCount = tasks.length - completedCount;

  return (
    <main className="app-shell">
      <div className="background-orb orb-one" aria-hidden="true" />
      <div className="background-orb orb-two" aria-hidden="true" />

      <div className="dashboard">
        <Header />
        <TaskForm addTask={addTask} />
        <TaskStats
          remaining={remainingCount}
          completed={completedCount}
          total={tasks.length}
        />

        <section className="panel tasks-panel" aria-labelledby="tasks-heading">
          <div className="tasks-toolbar">
            <div>
              <p className="section-kicker">MY TASKS</p>
              <h2 id="tasks-heading">Stay on track</h2>
            </div>
            <TaskFilter currentFilter={filter} setFilter={setFilter} />
          </div>

          <TaskList
            tasks={filteredTasks}
            filter={filter}
            toggleTask={toggleTask}
            editTask={editTask}
            deleteTask={deleteTask}
          />
        </section>

        <footer className="app-footer">
          <span>TaskFlow</span>
          <span>Built with React + localStorage</span>
        </footer>
      </div>
    </main>
  );
}

export default App;
