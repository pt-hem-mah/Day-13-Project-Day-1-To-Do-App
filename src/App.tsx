import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import TaskList from './TaskList';

export type Task = {
  id: number;
  text: string;
  completed: boolean;
};

function App() {
     const [tasks, setTasks] = useState<Task[]>([]);
    const [newTask, setNewTask] = useState("");

  // Add task
  const addTask = () => {
    if (newTask.trim() === "") return;

    const task: Task = {
      id: Date.now(),
      text: newTask,
      completed: false,
    };

    setTasks([...tasks, task]);
    setNewTask("");
  };

  // Toggle complete/incomplete
  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete task (optional)
  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
     <div className="todo-container">
      <h1>📝 To-Do App</h1>

      <div className="input-section">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter a task..."
        />
        <button onClick={addTask}>Add</button>
      </div>

      <TaskList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} />

      {tasks.length === 0 && <p className="empty">No tasks yet. Add one! 🚀</p>}
    </div>
  );
}

export default App;
