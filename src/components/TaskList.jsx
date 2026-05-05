import TaskItem from "./TaskItem";

export default function TaskList({ tasks, deleteTask, toggleTask }) {
  return (
    <ul>
      {tasks.length === 0 ? (
        <p>No tasks available</p>
      ) : (
        tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
          />
        ))
      )}
    </ul>
  );
}