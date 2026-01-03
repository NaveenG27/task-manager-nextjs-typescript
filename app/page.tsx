"use client";

import { useState } from "react";
import TaskItem from "./components/TaskItem";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Learn TypeScript", completed: false },
    { id: 2, title: "Build Task App", completed: true },
  ]);

  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;

    setTasks([
      ...tasks,
      { id: Date.now(), title: newTask, completed: false },
    ]);

    setNewTask("");
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div style={{ padding: "20px",
      maxWidth:"500px",
      margin:"40px auto",
      borderRadius:"8px",
      backgroundColor:"#111",
     }}>
      <h2 style={{marginBottom:"16px"}}>Task Manager (Next.js)</h2>

      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          title={task.title}
          completed={task.completed}
          onDelete={() => deleteTask(task.id)}
          onToggle={() => toggleTask(task.id)}
        />
      ))}
      
      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Enter new task"
      />
      <button style={{padding:"6px 12px", color:"#eaeaea"}} onClick={addTask}>Add</button>
    </div>
  );
}
