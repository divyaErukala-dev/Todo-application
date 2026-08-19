import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  function addTask() {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false
    };

    setTodos([...todos, newTodo]);
    setTask("");
  }

  function completeTask(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function deleteTask(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  const completedTasks = todos.filter((todo) => todo.completed);
  const pendingTasks = todos.filter((todo) => !todo.completed);

  return (
    <div className="app">
      <h1>Todo Application</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <h2>Pending Tasks</h2>

      {pendingTasks.length === 0 ? (
        <p>No pending tasks</p>
      ) : (
        pendingTasks.map((todo) => (
          <div className="todo-item" key={todo.id}>
            <span>{todo.text}</span>
            <div>
              <button onClick={() => completeTask(todo.id)}>Complete</button>
              <button onClick={() => deleteTask(todo.id)}>Delete</button>
            </div>
          </div>
        ))
      )}

      <h2>Completed Tasks</h2>

      {completedTasks.length === 0 ? (
        <p>No completed tasks</p>
      ) : (
        completedTasks.map((todo) => (
          <div className="todo-item completed" key={todo.id}>
            <span>{todo.text}</span>
            <div>
              <button onClick={() => completeTask(todo.id)}>Undo</button>
              <button onClick={() => deleteTask(todo.id)}>Delete</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default App;