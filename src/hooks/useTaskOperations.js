import {
  useCallback,
  useState,
} from "react";

import {
  createTask,
  updateTask,
  deleteTask,
} from "../utils/api";

export default function useTaskOperations(
  initialTasks = []
) {
  const [tasks, setTasks] =
    useState(initialTasks);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const addTask = useCallback(
    async (taskData) => {
      try {
        setLoading(true);
        setError("");

        const result =
          await createTask(taskData);

        const task = {
          ...result,
          ...taskData,
          id: Date.now(),
        };

        setTasks((oldTasks) => [
          task,
          ...oldTasks,
        ]);

        return task;
      } catch (error) {
        setError(error.message);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const removeTask = useCallback(
    async (id) => {
      try {
        setLoading(true);
        setError("");

        await deleteTask(id);

        setTasks((oldTasks) =>
          oldTasks.filter(
            (task) =>
              task.id !== id
          )
        );
      } catch (error) {
        setError(error.message);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const editTask = useCallback(
    async (id, taskData) => {
      try {
        setLoading(true);
        setError("");

        await updateTask(
          id,
          taskData
        );

        setTasks((oldTasks) =>
          oldTasks.map((task) =>
            task.id === id
              ? {
                  ...task,
                  ...taskData,
                }
              : task
          )
        );
      } catch (error) {
        setError(error.message);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const toggleTask =
    useCallback(
      async (task) => {
        const updatedTask = {
          ...task,
          completed:
            !task.completed,
        };

        await editTask(
          task.id,
          updatedTask
        );
      },
      [editTask]
    );

  return {
    tasks,
    setTasks,
    loading,
    error,
    addTask,
    removeTask,
    editTask,
    toggleTask,
  };
}