import React, { useState } from "react";

const GoalForm = ({ addGoal }) => {
  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !startDate || !endDate) return alert("Please fill all fields");
    addGoal({ id: Date.now(), title, startDate, endDate });
    setTitle("");
    setStartDate("");
    setEndDate("");
  };

  return (
    <form onSubmit={handleSubmit} className="goal-form">
      <input
        type="text"
        placeholder="Enter your goal"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
      <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
      <button type="submit">Add Goal</button>
    </form>
  );
};

export default GoalForm;
