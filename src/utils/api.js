const BASE_URL = "https://jsonplaceholder.typicode.com/todos";

export async function fetchTasks() {
  const response = await fetch(`${BASE_URL}?_limit=20`);

  if (!response.ok) {
    throw new Error("Erreur lors du chargement des tâches");
  }

  return response.json();
}

export async function fetchTaskById(id) {
  const response = await fetch(`${BASE_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Erreur lors du chargement de la tâche");
  }

  return response.json();
}

export async function createTask(taskData) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(taskData),
  });

  if (!response.ok) {
    throw new Error("Erreur lors de la création");
  }

  return response.json();
}

export async function updateTask(id, taskData) {
  const isLocalGeneratedId = String(id).length > 10;

  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(taskData),
  });

  if (!response.ok) {
    if (isLocalGeneratedId) {
      return taskData;
    }

    throw new Error("Erreur lors de la modification");
  }

  return response.json();
}

export async function deleteTask(id) {
  const isLocalGeneratedId = String(id).length > 10;

  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    if (isLocalGeneratedId) {
      return true;
    }

    throw new Error("Erreur lors de la suppression");
  }

  return true;
}