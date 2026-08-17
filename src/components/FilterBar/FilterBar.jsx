export default function FilterBar({
  filter,
  onFilterChange,
  totalCount,
  todoCount,
  completedCount,
}) {
  return (
    <div>
      <button
        onClick={() => onFilterChange("all")}
        disabled={filter === "all"}
      >
        Toutes ({totalCount})
      </button>

      <button
        onClick={() => onFilterChange("todo")}
        disabled={filter === "todo"}
      >
        À faire ({todoCount})
      </button>

      <button
        onClick={() => onFilterChange("completed")}
        disabled={filter === "completed"}
      >
        Terminées ({completedCount})
      </button>
    </div>
  );
}