const filters = ['All', 'Active', 'Completed'];

function TaskFilter({ currentFilter, setFilter }) {
  return (
    <div className="filter-tabs" aria-label="Filter tasks by status">
      {filters.map((filter) => (
        <button
          type="button"
          key={filter}
          className={currentFilter === filter ? 'filter-button active' : 'filter-button'}
          onClick={() => setFilter(filter)}
          aria-pressed={currentFilter === filter}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

export default TaskFilter;
