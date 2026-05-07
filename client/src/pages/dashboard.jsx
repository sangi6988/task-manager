import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  const addTask = async () => {
    await API.post("/tasks", { title });
    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const toggleComplete = async (task) => {
    await API.put(`/tasks/${task._id}`, {
      completed: !task.completed,
    });

    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl mb-5">
        Task Manager
      </h1>

      <div className="mb-5">
        <input
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          className="border p-2 mr-2"
          placeholder="New Task"
        />

        <button
          onClick={addTask}
          className="bg-blue-500 text-white px-4 py-2"
        >
          Add
        </button>
      </div>

      {tasks.map((task) => (
        <div
          key={task._id}
          className="border p-3 mb-2 flex justify-between"
        >
          <div>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() =>
                toggleComplete(task)
              }
            />

            <span className="ml-2">
              {task.title}
            </span>
          </div>

          <button
            onClick={() =>
              deleteTask(task._id)
            }
            className="text-red-500"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}