import { useMemo } from "react";

export default function Stats({ tasks }) {
  const stats = useMemo(() => {
    const total = tasks.length;

    const completed = tasks.filter(
      (task) => task.completed
    ).length;

    const remaining =
      total - completed;

    const percentage =
      total === 0
        ? 0
        : Math.round(
            (completed / total) * 100
          );

    return {
      total,
      completed,
      remaining,
      percentage,
    };
  }, [tasks]);

  return (
    <section className="stats">
      <h2>Statistiques</h2>

      <div className="stats-numbers">
        <span>
          Total : {stats.total}
        </span>

        <span>
          Terminées : {stats.completed}
        </span>

        <span>
          Restantes : {stats.remaining}
        </span>
      </div>

      <div className="progress">
        <div
          className="progress-bar"
          style={{
            width: `${stats.percentage}%`,
          }}
        />
      </div>

      <p>
        {stats.percentage}% terminé
      </p>
    </section>
  );
}