import { useState } from "react";

export default function TaskInput({ addTask }) {
  const [input, setInput] = useState("");

  const handleSubmit = () => {
    if (!input.trim()) return;
    addTask(input);
    setInput("");
  };

  return (
    <div className="task-input">
      <input
        type="text"
        placeholder="Enter task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button className="add-button" onClick={handleSubmit}>
        Add
      </button>
    </div>
  );
}