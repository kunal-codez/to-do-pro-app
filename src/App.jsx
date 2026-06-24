import { useState, useEffect } from "react";
import "./App.css"

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(()=>{
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : []
  });
  const [editId, setEditId] = useState(null);
  const [filter, setFilters] = useState("all");
  const [searchTask, setSearchTask] = useState("");

  useEffect(() => {
    console.log("Saving: ",tasks)
    localStorage.setItem("tasks", JSON.stringify(tasks))
  },[tasks]);

  const addOrEditTask = () => {
    if (editId === null) {
      if (task.trim() === "") {
        return
      }
      setTasks([...tasks, {
        id: Date.now(),
        name: task,
        completed: false
      }])
    } else {
      setTasks(tasks.map((item) =>
        item.id === editId ? { ...item, name: task } : item)
      );
    }
    setEditId(null);
    setTask("");
  }

  const editTask = (id) => {
    const taskToEdit = tasks.find((item => item.id === id));
    setTask(taskToEdit.name);
    setEditId(id);
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  }

  const toggleTask = (id) => {
    setTasks(tasks.map((item) => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  let filteredTasks = tasks;

  if (filter === "completed") {
    filteredTasks = tasks.filter(item => item.completed);
  }

  if (filter === "pending") {
    filteredTasks = tasks.filter(item => !item.completed);
  }

  filteredTasks = filteredTasks.filter((item) =>
    item.name.toLowerCase().includes(searchTask.toLowerCase())
  );

  console.log(tasks)

  return (
    <div>
      <div className="heading">
        <div>
          <h2>To-Do Pro App</h2>
        </div>
        <div className="filters">
          <button className={filter === "all" ? "activeBtn" : "filterBtn"} onClick={() => setFilters("all")}>All <a>({tasks.length})</a></button>
          <button className={filter === "completed" ? "activeBtn" : "filterBtn"} onClick={() => setFilters("completed")}>Completed <a>({tasks.filter((item) => item.completed === true).length})</a></button>
          <button className={filter === "pending" ? "activeBtn" : "filterBtn"} onClick={() => setFilters("pending")}>Pending <a>({tasks.filter((item) => item.completed !== true).length})</a></button>
        </div>
        <div className="inputsearch"> <div className="inputTask">
          <input
            type="text"
            value={task}
            placeholder="Enter the Task"
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addOrEditTask()
              }
            }}
          />
          <button onClick={() =>
            addOrEditTask()}> {
              editId === null ? "Add Task" : "Update Task"
            }
          </button>
        </div>
          <div className="searchTask">
            <input type="text"
              value={searchTask}
              placeholder="Search Task"
              onChange={(e) => setSearchTask(e.target.value)}
            />
          </div>
        </div>
      </div>
      < div className="tasks">
        {
          filteredTasks.map((item) => (
            <div className="taskCard" key={item.id} >
              <br />
              <button onClick={() => toggleTask(item.id)}>{item.completed === false ? "Mark as Complete" : "Mark as Incomplete"}</button><ul className={item.completed ? "completed" : ""}>{item.name}</ul> <button onClick={() => editTask(item.id)}>Edit</button><button onClick={() => deleteTask(item.id)}>Delete</button>
            </div>
          ))
        }
      </div>
    </div >
  )
}
export default App;