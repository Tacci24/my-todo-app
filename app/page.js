"use client";

import { useState, useEffect } from "react";
import { Trash2, Plus, Check, Moon, Sun } from "lucide-react";

export default function TodoApp() {
  // State management
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Initialize theme on compponent mount
  useEffect(() => {
    setMounted(true);
    const savedTasks = localStorage.getItem("tasks");
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }

    if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks, mounted]);

  // Toggle between light and dark theme
  const toggleTheme = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // Add a new task to the list
  const addTask = () => {
    if (input.trim()) {
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          text: input,
          completed: false,
          createdAt: new Date().toISOString(),
        },
      ]);
      setInput("");
    }
  };

  // Toggle task completion status
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete a task by ID
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Handle Enter key press in input field
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  // Format date and time for display
  const formatDateTime = (isoString) => {
    const date = new Date(isoString);
    const dateStr = date.toLocaleDateString("es-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    const timeStr = date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    return `${dateStr} at ${timeStr}`;
  };

  return (
    // Main container with full screen height and padding
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Main card container */}
        <div className="bg-card rounded-2xl shadow-xl p-8 transition-colors duration-300">
          {/* Header with title and theme toggle */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-center text-foreground flex-1">
              To Do List
            </h1>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-foreground rounded-lg transition-all hover:scale-110"
            >
              {darkMode ? <Sun size={24} /> : <Moon size={24} />}
            </button>
          </div>

          {/* Input section for adding new tasks */}
          <div className="flex gap-2 mb-6">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Add a new task...."
              className="flex-1 px-4 py-3 bg-card text-foreground placeholder:text-placeholder border-2 border-border rounded-lg transition-all focus:outline-none focus:border-primary"
            />
            <button
              onClick={addTask}
              className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-lg transition-all flex items-center gap-2 font-medium hover:scale-105"
            >
              <Plus size={20} />
              Add
            </button>
          </div>

          {/* Task List section */}
          <div className="space-y-2">
            {tasks.length === 0 ? (
              <p className="text-center text-gray-400 py-8">
                No tasks yet. Add one to get started
              </p>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className="task-item flex items-center gap-3 p-4 bg-gray-50 rounded-lg transition-all hover:scale-[1.02]"
                >
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={`flex-shrink-0 w-6 h-6 rounded flex items-center justify-center transition-all border-2 ${
                      task.completed
                        ? "bg-success border-success"
                        : "border-border hover:border-success"
                    }`}
                  >
                    {task.completed && (
                      <Check size={16} className="text-white" />
                    )}
                  </button>

                  <div className="flex-1">
                    <span
                      className={`block transition-all ${
                        task.completed
                          ? "line-through text-gray-400"
                          : "text-gray-700"
                      }`}
                    >
                      {task.text}
                    </span>
                    {task.createdAt && (
                      <span className="text-xs text-gray-400 mt-1 block">
                        {formatDateTime(task.createdAt)}
                      </span>
                    )}
                  </div>

                  {/* Delete button */}
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-danger hover:text-danger-hover transition-all hover:scale-110"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Task counter */}
          {tasks.length > 0 && (
            <div className="mt-6 pt-4 border-t border-border transition-colors">
              <p className="text-sm text-gray-600 text-center">
                {tasks.filter((t) => !t.completed).length} of {tasks.length}
                tasks remaining
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
