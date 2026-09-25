import { useState } from 'react';

const categories = ['Personal', 'Work', 'Urgent', 'Study'];

function TaskForm({ addTask }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Personal');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Please enter a task before adding it.');
      return;
    }

    addTask(trimmedTitle, category);
    setTitle('');
    setCategory('Personal');
    setError('');
  };

  const handleTitleChange = (event) => {
    setTitle(event.target.value);
    if (error) {
      setError('');
    }
  };

  return (
    <section className="panel task-form-panel" aria-labelledby="add-task-heading">
      <div className="section-heading-row">
        <div>
          <p className="section-kicker">QUICK ADD</p>
          <h2 id="add-task-heading">Add a new task</h2>
        </div>
      </div>

      <form className="task-form" onSubmit={handleSubmit} noValidate>
        <div className="field task-title-field">
          <label htmlFor="task-title">Task</label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={handleTitleChange}
            placeholder="What needs to be done?"
            maxLength={120}
            aria-describedby={error ? 'task-form-error' : undefined}
          />
        </div>

        <div className="field category-field">
          <label htmlFor="task-category">Category</label>
          <select
            id="task-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <button className="primary-button" type="submit">
          <span aria-hidden="true">+</span>
          Add Task
        </button>
      </form>

      {error && (
        <p id="task-form-error" className="form-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}

export default TaskForm;
