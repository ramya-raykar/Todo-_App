import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [editIndex, setEditIndex] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) setTodos(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTask = () => {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      const updated = [...todos];
      updated[editIndex].text = task;
      setTodos(updated);
      setEditIndex(null);
    } else {
      setTodos([...todos, { text: task, completed: false }]);
    }

    setTask("");
  };

  const deleteTask = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const toggleTask = (index) => {
    const updated = [...todos];
    updated[index].completed = !updated[index].completed;
    setTodos(updated);
  };

  const editTask = (index) => {
    setTask(todos[index].text);
    setEditIndex(index);
  };

  const clearAll = () => {
    setTodos([]);
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  const completedCount = todos.filter(t => t.completed).length;
  const pendingCount = todos.length - completedCount;

  return (
    <div className={darkMode ? "container dark" : "container"}>
      <h1>Todo App 📝</h1>
      <button onClick={() => setDarkMode(!darkMode)} style={{ marginBottom: "10px" }}>
  {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
</button>

      <div className="input-section">
        <input
  type="text"
  placeholder="Enter task..."
  value={task}
  onChange={(e) => setTask(e.target.value)}
  onKeyDown={(e) => e.key === "Enter" && addTask()}
/>
        <button onClick={addTask}>
  {editIndex !== null ? "Update ✏️" : "Add ➕"}
</button>
      </div>

      <div className="filters">
  <button
    className={filter === "all" ? "active" : ""}
    onClick={() => setFilter("all")}
  >
    All
  </button>

  <button
    className={filter === "completed" ? "active" : ""}
    onClick={() => setFilter("completed")}
  >
    Completed
  </button>

  <button
    className={filter === "pending" ? "active" : ""}
    onClick={() => setFilter("pending")}
  >
    Pending
  </button>
</div>

      <p>
        ✅ Completed: {completedCount} | ⏳ Pending: {pendingCount}
      </p>

      <ul>
        {filteredTodos.map((t, index) => (
          <li key={index} className="todo-item">
            <span
              onClick={() => toggleTask(index)}
              className={t.completed ? "done" : ""}
            >
              {t.text}
            </span>

            <div>
              <button onClick={() => editTask(index)}>✏️</button>
              <button onClick={() => deleteTask(index)}>❌</button>
            </div>
          {filteredTodos.length === 0 && (
  <p style={{ marginTop: "20px", color: "gray" }}>
    No tasks yet... Start adding 🚀
  </p>
)}
          </li>
        ))}
      </ul>

      {todos.length > 0 && (
        <button onClick={clearAll} style={{ marginTop: "15px", background: "red" }}>
          Clear All
        </button>
        
      )}
    </div>
  );
}

export default App;