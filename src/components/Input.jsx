import { useState } from "react";
import TaskList from "./TaskList";

const Input = ({ darkMode }) => {
  const [tasks, setTask] = useState([])
  
  const [inputItem, setInputItem] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    if (!inputItem.trim()) {
      alert("please enter the task ");
      return;
    }

    const newTask = { text:inputItem.trim(), completed:false};

    setTask([...tasks, newTask]);
    setInputItem("");
  };









  return (
    <div>
      <form id="addtask" name="addtask" onSubmit={addTask}>
        <label
          htmlFor="task"
          className="block text-lg font-semibold text-blue-700 mb-2"
        >
          Add Task :
        </label>
        
        <input
          id="task"
          name="task"
          className="flex-grow border border-gray-300 dark:border-gray-700 rounded-l px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-white"
          placeholder="Enter your task"
          type="text"
          value={inputItem}
          onChange={(e) => setInputItem(e.target.value)}
        />

        <button
          type="sumbit"
          className="bg-blue-500 hover:bg-blue-600 ml-6 text-white font-bold py-2 px-4 rounded"
          onClick={addTask}
        >
          Add{" "}
        </button>
      </form>


      <TaskList darkMode={darkMode} task={tasks} setTask={setTask} 
       
      
      />
    </div>
  );
};

export default Input;
