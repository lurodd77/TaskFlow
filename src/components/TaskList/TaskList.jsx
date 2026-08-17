import TaskItem from "../TaskItem/TaskItem";

export default function TaskList({
  tasks,
  onDelete,
  onToggle,
  onEdit,
  disabled,
}) {
  if (tasks.length === 0) {
    return (
      <p className="empty-message">
        Aucune tâche trouvée.
      </p>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
          disabled={disabled}
        />
      ))}
    </div>
  );
}