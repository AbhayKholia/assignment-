import { useState } from "react";

function TaskForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");

  async function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    const created = await onCreate({ title: title.trim(), priority });
    if (created) {
      setTitle("");
      setPriority("medium");
    }
  }

  return (
    <form className="task-form panel" onSubmit={handleSubmit}>
      <input aria-label="Task title" type="text" placeholder="Enter task title"
        value={title} onChange={(event) => setTitle(event.target.value)} required />
      <select aria-label="Task priority" value={priority}
        onChange={(event) => setPriority(event.target.value)}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;
