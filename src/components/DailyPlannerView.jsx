import React, { useState } from "react";
import { CalendarDays } from "lucide-react";

export default function DailyPlannerView() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Check today's air quality", done: false },
    { id: 2, text: "Plan outdoor activities", done: false },
    { id: 3, text: "Drink enough water", done: false },
  ]);

  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (!newTask.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: newTask.trim(),
        done: false,
      },
    ]);

    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  };

  const completedCount = tasks.filter(
    (task) => task.done
  ).length;

  return (
    <div className="daily-planner-view">
      <div className="planner-heading">
        <CalendarDays size={30} />

        <div>
          <h2>Daily Planner</h2>
          <p>Plan your healthy and productive day.</p>
        </div>
      </div>

      <div className="planner-card">
        <h3>Today's Tasks</h3>

        <div className="task-input">
          <input
            type="text"
            placeholder="Add a new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask();
            }}
          />

          <button onClick={addTask}>
            Add Task
          </button>
        </div>

        <div className="task-list">
          {tasks.map((task) => (
            <label className="task-item" key={task.id}>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />

              <span className={task.done ? "completed" : ""}>
                {task.text}
              </span>
            </label>
          ))}
        </div>

        <p className="task-progress">
          Completed: {completedCount} / {tasks.length}
        </p>
      </div>
    </div>
  );
}
