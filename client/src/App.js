import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState([]);

  const getTasks = async () => {
    const res = await axios.get("http://localhost:5000/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    getTasks();
  }, []);

  const addTask = async () => {

    await axios.post("http://localhost:5000/tasks", {
      title
    });

    setTitle("");

    getTasks();
  };

  return (
    <div style={{padding:"20px"}}>

      <h1>Task Manager</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={addTask}>
        Add
      </button>

      <ul>
        {
          tasks.map((task) => (
            <li key={task._id}>
              {task.title}
            </li>
          ))
        }
      </ul>

    </div>
  );
}

export default App;