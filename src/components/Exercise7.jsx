import { useState } from "react";

export default function Exercise7() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);

    const handleChange = (e) => {
      setTask(e.target.value);
    }

    const addTask = () => {
      setTasks([...tasks, task])
    }

    const removeTask = (index) => {
      setTasks(tasks.filter((_, i) => i !== index))
    }

  return (
    <>
      <div>
        <input type="text" name="task" value={task} onChange={handleChange} className="border"/>
        <button onClick={addTask}>Add task</button>
        <div>
            <h1>To do list:</h1>
                <ul>
                    {tasks.map((task, index) => {
                      return (
                        <li>{task}
                        <button onClick={() => removeTask(index)} className="p-2 ml-1 bg-amber-200">Delete</button>
                        </li>
                        
                      );
                    })}
                </ul>
            </div>
        </div>
    </>
  );
}
