import DeleteTask from "./DeleteTask";
import EditTask from "./EditTask";



const TaskList = ({ task, darkMode, setTask }) => {

  const toggleTask = (id) => {
    const updatedTasks = task.map((t, index) =>
      index === id ? { ...t, completed: !t.completed } : t
    );
    setTask(updatedTasks);
  };  

  
  


  return (
    <>
      <div>
        {task?.map((t, i) => (
          <ul key={i}>
            <li
              className={`flex items-center ${
                darkMode ? "text-white" : "text-black"
              }`}
            >
              <input type="checkbox" checked={t.completed} 
              onChange={()=>toggleTask(i)}
              className="mr-2"
              
              />
            <span className={t.completed ? " line-through" : ""}>{t.text}</span>
              <EditTask task={task} id={i} setTask={setTask}/>
              <DeleteTask task={task} id={i} setTask={setTask} />
            </li>
          </ul>
        ))}
      </div>
    </>
  );
};

export default TaskList;
