import { useState } from "react";

function EditTask({id,task, setTask}) {

  const [isEdit, setIsEdit] = useState(false);
  const [editText, setEditText] = useState(task[id]?.text);
  

  const handleSave = (id) => {
    const updateTask = [...task];
    console.log("before edit", updateTask);
    console.log(updateTask[id])
    updateTask[id].text=editText.trim();
      console.log("edit", editText);
    console.log("Updated Task", updateTask);
    
  setTask(updateTask);
  setIsEdit(false);

}
 
   
  return (
    <>
      {isEdit ? (
        <>
        <input type="text"
        value={editText || ""}
        onChange={(e)=>setEditText(e.target.value)}
        />

        <button
         className="bg-blue-500 text-white px-2 py-1 ml-2 rounded"
         onClick={()=>handleSave(id)}
        >Save</button>
        
        </>
      ):(
        <button 
        className="bg-green-500 hover:bg-yellow-400 text-white font-bold py-1 my-5 mx-3 px-2 rounded"

        onClick={()=>setIsEdit(true)} >Edit</button>
      )}
     
      
  
     
    </>
  );
}

export default EditTask;
