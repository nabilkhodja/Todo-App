function TodoStats({ todos }) {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const pending = total - completed;

  return (
    <div className="stats-container">
      <div className="stat-item">
        <p className="stat-number total">{total}</p>
        <p className="stat-label">Total</p>
      </div>
      <div className="stat-item">
        <p className="stat-number completed">{completed}</p>
        <p className="stat-label">Terminées</p>
      </div>
      <div className="stat-item">
        <p className="stat-number pending">{pending}</p>
        <p className="stat-label">En cours</p>
      </div>
    </div>
  );
}

export default TodoStats;