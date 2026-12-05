import { useEffect, useState } from "react";
import taskService from "../services/taskService";

function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    taskService.getAll()
      .then((data) => {
        if (active) setTasks(data);
      })
      .catch(() => {
        if (active) setError("Failed to fetch tasks");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  async function createTask(taskData) {
    try {
      setError("");
      const task = await taskService.create(taskData);
      setTasks((current) => [...current, task]);
      return true;
    } catch {
      setError("Failed to create task");
      return false;
    }
  }

  async function completeTask(id) {
    try {
      setError("");
      const updated = await taskService.updateStatus(id, "completed");
      setTasks((current) => current.map((task) => task.id === id ? updated : task));
    } catch {
      setError("Failed to update task");
    }
  }

  async function deleteTask(id) {
    try {
      setError("");
      await taskService.remove(id);
      setTasks((current) => current.filter((task) => task.id !== id));
    } catch {
      setError("Failed to delete task");
    }
  }

  return { tasks, loading, error, createTask, completeTask, deleteTask };
}

export default useTasks;
