import { useMemo, useState } from "react";
import { PRIORITY_ORDER } from "../constants/taskConstants";

function TaskFilters({ tasks, children }) {
  const [status, setStatus] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [search, setSearch] = useState("");

  const filteredTasks = useMemo(() => tasks
    .filter((task) => status === "all" || task.status === status)
    .filter((task) => task.title.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((first, second) => sortBy === "priority"
      ? PRIORITY_ORDER[second.priority] - PRIORITY_ORDER[first.priority]
      : new Date(second.createdAt) - new Date(first.createdAt)),
  [tasks, status, sortBy, search]);

  return (
    <>
      <section className="filters panel" aria-label="Task filters">
        <input aria-label="Search tasks" placeholder="Search tasks..." value={search}
          onChange={(event) => setSearch(event.target.value)} />
        <select aria-label="Filter by status" value={status}
          onChange={(event) => setStatus(event.target.value)}>
          <option value="all">All Tasks</option>
          <option value="todo">Todo</option>
          <option value="completed">Completed</option>
        </select>
        <select aria-label="Sort tasks" value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}>
          <option value="date">Sort by Date</option>
          <option value="priority">Sort by Priority</option>
        </select>
      </section>
      {children(filteredTasks)}
    </>
  );
}

export default TaskFilters;
