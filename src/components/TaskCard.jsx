function TaskCard({ task, onComplete, onDelete }) {
  return (
    <article className={`task task--${task.status}`}>
      <div className="task__content">
        <div className="task__heading">
          <h2>{task.title}</h2>
          <span className={`badge badge--${task.priority}`}>{task.priority}</span>
        </div>
        <p>Status: {task.status}</p>
        <p>Created: {new Date(task.createdAt).toLocaleDateString()}</p>
      </div>
      <div className="task__actions">
        <button disabled={task.status === "completed"} onClick={() => onComplete(task.id)}>
          Complete
        </button>
        <button className="button--danger" onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </article>
  );
}

export default TaskCard;
