import { useState, useEffect } from "react";

export default function TaskList() {

  const [tasks, setTasks] = useState(() => {
    return JSON.parse(
      localStorage.getItem("tasks")
    ) || [];
  });

  const [title, setTitle] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  const addTask = () => {

    if (!title.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title,
        completed: false,
        aircraft: "A320"
      }
    ]);

    setTitle("");
  };

  const deleteTask = (id) => {

    setTasks(
      tasks.filter(
        task => task.id !== id
      )
    );
  };

  const toggleTask = (id) => {

    const updatedTasks = tasks.map(task => {

      if (task.id === id) {

        const updatedTask = {
          ...task,
          completed: !task.completed
        };

        // Add to Maintenance History when completed
        if (
          !task.completed &&
          updatedTask.completed
        ) {

          const history =
            JSON.parse(
              localStorage.getItem("history")
            ) || [];

          history.push({
            id: Date.now(),
            aircraft:
              task.aircraft || "A320",
            workDone: task.title,
            date: new Date().toLocaleDateString()
          });

          localStorage.setItem(
            "history",
            JSON.stringify(history)
          );
        }

        return updatedTask;
      }

      return task;
    });

    setTasks(updatedTasks);
  };

  return (
    <div className="content">

      <h1>Task Management</h1>

      <input
        placeholder="Task Name"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <button onClick={addTask}>
        Add Task
      </button>

      <br />
      <br />

      {tasks.map(task => (

        <div
          className="card"
          key={task.id}
        >

          <h3>{task.title}</h3>

          <p>
            Aircraft:
            {" "}
            {task.aircraft}
          </p>

          <p>
            Status:
            {" "}
            {task.completed
              ? "Completed"
              : "Pending"}
          </p>

          <button
            onClick={() =>
              toggleTask(task.id)
            }
          >
            {task.completed
              ? "Mark Pending"
              : "Mark Complete"}
          </button>

          <button
            onClick={() =>
              deleteTask(task.id)
            }
            style={{
              marginLeft: "10px"
            }}
          >
            Delete
          </button>

        </div>

      ))}

    </div>
  );
}