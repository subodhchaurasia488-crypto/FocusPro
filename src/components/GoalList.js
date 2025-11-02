import React from "react";
import "./GoalList.css";

const GoalList = ({ goals, deleteGoal }) => {
  const calculateDaysLeft = (endDate) => {
    const diff = new Date(endDate) - new Date();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const getGoalStatus = (endDate) => {
    const daysLeft = calculateDaysLeft(endDate);
    return daysLeft <= 0 ? "Completed ✅" : "In Progress ⏳";
  };

  return (
    <div className="goal-list-container">
      {goals.length === 0 ? (
        <p className="no-goals">No goals yet. Start adding!</p>
      ) : (
        goals.map((goal) => {
          const daysLeft = calculateDaysLeft(goal.endDate);
          const status = getGoalStatus(goal.endDate);
          const isCompleted = daysLeft <= 0;

          // --- SAFE, readable progress calculation ---
          const start = new Date(goal.startDate);
          const end = new Date(goal.endDate);
          const msPerDay = 1000 * 60 * 60 * 24;
          const durationDays = Math.ceil((end - start) / msPerDay);

          // If durationDays <= 0, treat as completed (or 100% progress)
          const elapsedDays =
            durationDays > 0 ? Math.max(durationDays - daysLeft, 0) : durationDays <= 0 ? durationDays : 0;

          let progressPercent;
          if (durationDays <= 0) {
            progressPercent = 100;
          } else {
            progressPercent = Math.round((elapsedDays / durationDays) * 100);
            // clamp to 0..100
            progressPercent = Math.min(Math.max(progressPercent, 0), 100);
          }

          return (
            <div key={goal.id} className={`goal-card ${isCompleted ? "completed" : ""}`}>
              <div className="goal-header">
                <h3>{goal.title}</h3>
                <span className={`status ${isCompleted ? "done" : "active"}`}>{status}</span>
              </div>

              <div className="goal-dates">
                <p>
                  <strong>Start:</strong> {goal.startDate}
                </p>
                <p>
                  <strong>End:</strong> {goal.endDate}
                </p>
              </div>

              <div className="progress">
                <div className="progress-bar" aria-hidden="true">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="progress-meta">
                  <span>{progressPercent}%</span>
                  <span>{daysLeft > 0 ? `${daysLeft} days left` : "Goal duration ended"}</span>
                </div>
              </div>

              <button className="delete-btn" onClick={() => deleteGoal(goal.id)}>
                🗑 Delete
              </button>
            </div>
          );
        })
      )}
    </div>
  );
};

export default GoalList;
