import React, { useState } from "react";

const GoalItem = ({ goal, deleteGoal, updateGoal }) => {
  const { id, title, startDate, endDate } = goal;

  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);
  const [editedStart, setEditedStart] = useState(startDate);
  const [editedEnd, setEditedEnd] = useState(endDate);

  // Progress calculations
  const start = new Date(startDate);
  const end = new Date(endDate);
  const today = new Date();

  const totalDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  const daysPassed = Math.ceil((today - start) / (1000 * 60 * 60 * 24));
  const progress =
    daysPassed <= 0
      ? 0
      : daysPassed >= totalDays
      ? 100
      : Math.round((daysPassed / totalDays) * 100);
  const daysLeft = Math.max(totalDays - daysPassed, 0);

  const handleSave = () => {
    updateGoal(id, editedTitle, editedStart, editedEnd);
    setIsEditing(false);
  };

  return (
    <div className="goal-card">
      {isEditing ? (
        <div className="edit-mode">
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
          />
          <input
            type="date"
            value={editedStart}
            onChange={(e) => setEditedStart(e.target.value)}
          />
          <input
            type="date"
            value={editedEnd}
            onChange={(e) => setEditedEnd(e.target.value)}
          />
          <button onClick={handleSave} className="save-btn">💾 Save</button>
        </div>
      ) : (
        <>
          <h3>{title}</h3>
          <p className="dates">
            <strong>{startDate}</strong> → <strong>{endDate}</strong>
          </p>

          {/* Progress Bar */}
          <div className="progress-container">
            <div className="progress-labels">
              <span>Progress: {progress}%</span>
              <span>{daysLeft} days left</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Buttons */}
          <div className="goal-buttons">
            <button onClick={() => setIsEditing(true)} className="edit-btn">
              ✏️ Edit
            </button>
            <button onClick={() => deleteGoal(id)} className="delete-btn">
              🗑️ Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default GoalItem;
