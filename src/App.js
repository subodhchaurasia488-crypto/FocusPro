import React, { useState, useEffect } from "react";
import GoalForm from "./components/GoalForm";
import GoalList from "./components/GoalList";
import "./style.css";

const App = () => {
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem("goals");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);

  const addGoal = (goal) => setGoals([...goals, goal]);
  const deleteGoal = (id) => setGoals(goals.filter((g) => g.id !== id));

  const updateGoal = (id, newTitle, newStart, newEnd) => {
    setGoals(
      goals.map((goal) =>
        goal.id === id
          ? { ...goal, title: newTitle, startDate: newStart, endDate: newEnd }
          : goal
      )
    );
  };

  return (
    <div className="app">
      <h1>🎯 Goal Setter</h1>
      <GoalForm addGoal={addGoal} />
      <GoalList goals={goals} deleteGoal={deleteGoal} updateGoal={updateGoal} />
    </div>
  );
};

export default App;
