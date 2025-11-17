import { useContext, useEffect, useMemo, useState, useRef, useCallback } from "react";
import { AppContext } from "../context/AppContext";
import { Link } from "react-router-dom";

export default function Tasks() {
  const { state, dispatch } = useContext(AppContext);
  const [text, setText] = useState("");
  const inputRef = useRef();

  // Auto-focus input when page loads
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Add new task
  const addTask = useCallback(() => {
    if (!text.trim()) return;

    dispatch({
      type: "ADD_TASK",
      payload: { id: Date.now(), text: text.trim(), completed: false },
    });

    setText("");
  }, [text, dispatch]);

  // Delete task
  const deleteTask = (id) => {
    dispatch({ type: "DELETE_TASK", payload: id });
  };

  // Toggle task completed
  const toggleComplete = (id) => {
    dispatch({ type: "TOGGLE_TASK", payload: id });
  };

  // Memoized total tasks count
  const totalTasks = useMemo(() => state.tasks.length, [state.tasks]);

  return (
    <div className="max-w-3xl mx-auto p-6">
      
      {/* Title */}
      <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Tasks ({totalTasks})
      </h1>

      {/* Add task */}
      <div className="flex gap-3 mb-6">
        <input
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          placeholder="Add a new task and press Enter"
          className="flex-1 border px-3 py-2 rounded bg-white dark:bg-gray-800 dark:text-white"
        />

        <button
          onClick={addTask}
          className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
        >
          Add
        </button>
      </div>

      {/* Task list */}
      <ul className="space-y-3">
        {state.tasks.length === 0 && (
          <li className="text-gray-600 dark:text-gray-400">No tasks</li>
        )}

        {state.tasks.map((task) => (
          <li
            key={task.id}
            className="flex justify-between items-center bg-white dark:bg-gray-900 p-3 rounded border"
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={!!task.completed}
                onChange={() => toggleComplete(task.id)}
                className="w-4 h-4"
              />

              <Link
                to={`/tasks/${task.id}`}
                className={`${
                  task.completed ? "line-through text-gray-500" : "text-gray-800 dark:text-gray-200"
                }`}
              >
                {task.text}
              </Link>
            </div>

            <button
              onClick={() => deleteTask(task.id)}
              className="px-2 py-1 border rounded text-sm hover:bg-red-100 dark:hover:bg-red-900"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
