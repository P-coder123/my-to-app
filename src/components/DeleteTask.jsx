function DeleteTask({ task, id, setTask }) {
  // console.log("Delete Component Render");

  const deleteItem = (id) => {
    const deletedItems = task.filter((item, i) => i !== id);
    console.log("Item delted", id);
    console.log(deletedItems);
    setTask(deletedItems);
  };

  return (
    <button
      className="ml-2 bg-red-500 hover:bg-red-600 text-white font-bold py-1  my-5 mx-3 px-2 rounded"
      onClick={() => deleteItem(id)}
    >
      Delete
    </button>
  );
}
export default DeleteTask;
