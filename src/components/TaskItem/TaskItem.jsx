import React from "react";

function TaskItem({
  task,
  onDelete,
  onToggle,
  onEdit,
  disabled,
}) {
  return (
    <div className="task-item">
      <div className="task-main">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
          disabled={disabled}
        />

        <div>
          <h3
            style={{
              textDecoration: task.completed
                ? "line-through"
                : "none",
            }}
          >
            {task.title}
          </h3>

          {task.description && (
            <p>{task.description}</p>
          )}

          {task.priority && (
            <span>
              Priorité : {task.priority}
            </span>
          )}
        </div>
      </div>

      <div className="task-actions">
        <button
          onClick={() => onEdit(task)}
          disabled={disabled}
        >
          Modifier
        </button>

        <button
          onClick={() => onDelete(task.id)}
          disabled={disabled}
        >
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default React.memo(TaskItem);