export default function TaskItem({ task, deleteTask, toggleTask }) {
  return (
    <li 
      style={{
        textDecoration: task.completed ? "line-through" : "none",
        color: task.completed ? "gray" : "black",
        margin: "10px",
      }}
    >
      <span onClick={() => toggleTask(task.id)}>
        {task.text}
      </span>

      <button className="delete-button" onClick={() => deleteTask(task.id)} style={{ marginLeft: "10px" }}>
        Delete
      </button>
    </li>
  );
}