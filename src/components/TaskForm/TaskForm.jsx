import { useEffect, useState } from "react";

export default function TaskForm({
  onAdd,
  onUpdate,
  editingTask,
  onCancelEdit,
}) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || "",
        description: editingTask.description || "",
        priority: editingTask.priority || "medium",
      });
    } else {
      setForm({
        title: "",
        description: "",
        priority: "medium",
      });
    }
  }, [editingTask]);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((oldForm) => ({
      ...oldForm,
      [name]: value,
    }));

    if (name === "title" && value.trim()) {
      setError("");
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.title.trim()) {
      setError("Le titre est obligatoire.");
      return;
    }

    if (editingTask) {
      onUpdate(form);
    } else {
      onAdd(form);
    }

    setForm({
      title: "",
      description: "",
      priority: "medium",
    });

    setError("");
  }

  function handleCancel() {
    setForm({
      title: "",
      description: "",
      priority: "medium",
    });

    setError("");
    onCancelEdit();
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>
        {editingTask
          ? "Modifier la tâche"
          : "Nouvelle tâche"}
      </h2>

      <input
        type="text"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Titre de la tâche"
      />

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
      />

      <select
        name="priority"
        value={form.priority}
        onChange={handleChange}
      >
        <option value="low">
          Faible
        </option>

        <option value="medium">
          Moyenne
        </option>

        <option value="high">
          Haute
        </option>
      </select>

      <button type="submit">
        {editingTask
          ? "Modifier"
          : "Ajouter"}
      </button>

      {editingTask && (
        <button
          type="button"
          onClick={handleCancel}
        >
          Annuler
        </button>
      )}
    </form>
  );
}