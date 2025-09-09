import React from "react";
import { Task } from "./App";
 
type TaskItemProps = {
  task: Task;
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
};

const TaskItem: React.FC<TaskItemProps> = ({ task, toggleTask, deleteTask }) => {
  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      {/* Checkbox for complete/incomplete */}
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      {/* Task text */}
      <span>{task.text}</span>

      {/* Delete button */}
      <button className="delete-btn" onClick={() => deleteTask(task.id)}>
        ❌
      </button>
    </li>
  );
};

export default TaskItem;

