function TaskStats({ remaining, completed, total }) {
  const stats = [
    { label: 'Remaining', value: remaining, icon: '◷' },
    { label: 'Completed', value: completed, icon: '✓' },
    { label: 'Total', value: total, icon: '≡' },
  ];

  return (
    <section className="stats-grid" aria-label="Task statistics">
      {stats.map((stat) => (
        <article className="stat-card" key={stat.label}>
          <div className="stat-icon" aria-hidden="true">
            {stat.icon}
          </div>
          <div>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        </article>
      ))}
    </section>
  );
}

export default TaskStats;
