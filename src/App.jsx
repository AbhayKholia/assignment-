import "./App.css";
import TaskFilters from "./components/TaskFilters";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import useTasks from "./hooks/useTasks";

function App() {
  const { tasks, loading, error, createTask, completeTask, deleteTask } = useTasks();

  return (
    <main className="container">
      <header className="page-header">
        <p className="eyebrow">Stay organized</p>
        <h1>Task Management App</h1>
      </header>
      <TaskForm onCreate={createTask} />
      <TaskFilters tasks={tasks}>
        {(filteredTasks) => (
          <TaskList tasks={filteredTasks} loading={loading} error={error}
            onComplete={completeTask} onDelete={deleteTask} />
        )}
      </TaskFilters>
    </main>
  );
}

export default App;
