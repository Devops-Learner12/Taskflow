import { useState } from 'react';

const categories = ['Personal', 'Work', 'Urgent', 'Study'];

function TaskItem({ task, toggleTask, editTask, deleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedCategory, setEditedCategory] = useState(task.category);
  const [editError, setEditError] = useState('');

  const startEditing = () => {
    setEditedTitle(task.title);
    setEditedCategory(task.category);
    setEditError('');
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setEditedTitle(task.title);
    setEditedCategory(task.category);
    setEditError('');
    setIsEditing(false);
  };

  const handleSave = (event) => {
    event.preventDefault();
    const trimmedTitle = editedTitle.trim();

    if (!trimmedTitle) {
      setEditError('Task name cannot be empty.');
      return;
    }

    editTask(task.id, trimmedTitle, editedCategory);
    setEditError('');
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className="task-card editing-card">
        <form className="edit-form" onSubmit={handleSave}>
          <div className="field edit-title-field">
            <label htmlFor={`edit-title-${task.id}`}>Task name</label>
            <input
              id={`edit-title-${task.id}`}
              type="text"
              value={editedTitle}
              onChange={(event) => {
                setEditedTitle(event.target.value);
                if (editError) setEditError('');
              }}
              maxLength={120}
              autoFocus
            />
          </div>

          <div className="field edit-category-field">
            <label htmlFor={`edit-category-${task.id}`}>Category</label>
            <select
              id={`edit-category-${task.id}`}
              value={editedCategory}
              onChange={(event) => setEditedCategory(event.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="edit-actions">
            <button type="submit" className="small-button save-button">
              Save
            </button>
            <button type="button" className="small-button cancel-button" onClick={cancelEditing}>
              Cancel
            </button>
          </div>
        </form>

        {editError && (
          <p className="form-error edit-error" role="alert">
            {editError}
          </p>
        )}
      </li>
    );
  }

  return (
    <li className={task.completed ? 'task-card completed-task' : 'task-card'}>
      <button
        type="button"
        className={task.completed ? 'task-checkbox checked' : 'task-checkbox'}
        onClick={() => toggleTask(task.id)}
        aria-label={task.completed ? `Mark ${task.title} as active` : `Mark ${task.title} as completed`}
      >
        {task.completed ? '✓' : ''}
      </button>

      <div className="task-content">
        <p className="task-title">{task.title}</p>
        <span className={`category-badge category-${task.category.toLowerCase()}`}>
          {task.category}
        </span>
      </div>

      <div className="task-actions">
        <button type="button" className="icon-text-button edit-button" onClick={startEditing}>
          Edit
        </button>
        <button
          type="button"
          className="icon-text-button delete-button"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
