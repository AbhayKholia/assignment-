import TaskCard from "./TaskCard";

function TaskList({ tasks, loading, error, onComplete, onDelete }) {
  if (loading) return <p className="message">Loading tasks...</p>;
  if (error) return <p className="message error">{error}</p>;
  if (tasks.length === 0) return <p className="message">No tasks found</p>;

  return (
    <section className="task-list" aria-label="Tasks">
      {tasks.map((task) => <TaskCard key={task.id} task={task}
        onComplete={onComplete} onDelete={onDelete} />)}
    </section>
  );
}

export default TaskList;
