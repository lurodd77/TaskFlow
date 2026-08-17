import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import TaskForm from "./components/TaskForm/TaskForm";
import SearchBar from "./components/SearchBar/SearchBar";
import FilterBar from "./components/FilterBar/FilterBar";
import TaskList from "./components/TaskList/TaskList";
import Stats from "./components/Stats/Stats";
import ThemeToggle from "./components/ThemeToggle/ThemeToggle";
import Pagination from "./components/Pagination/Pagination";

import useFetch from "./hooks/useFetch";
import useDebounce from "./hooks/useDebounce";

import {
  createTask,
  updateTask,
  deleteTask,
} from "./utils/api";

import { useNotification } from "./contexts/NotificationContext";

import "./App.css";

export default function App() {
  // Toutes les tâches
  const [tasks, setTasks] = useState([]);

  // Recherche
  const [searchTerm, setSearchTerm] = useState("");

  // Filtre : all / todo / completed
  const [filter, setFilter] = useState("all");

  // Tâche en cours de modification
  const [editingTask, setEditingTask] = useState(null);

  // Chargement des opérations CRUD
  const [operationLoading, setOperationLoading] =
    useState(false);

  // Erreur CRUD
  const [operationError, setOperationError] =
    useState("");

  // Pagination
  const [page, setPage] = useState(1);

  // État connexion Internet
  const [isOnline, setIsOnline] =
    useState(navigator.onLine);

  // Notifications
  const { showNotification } = useNotification();

  // Recherche retardée de 500 ms
  const debouncedSearch = useDebounce(
    searchTerm,
    500
  );

  // Chargement des tâches depuis JSONPlaceholder
  const {
    data,
    loading,
    error,
  } = useFetch(
    `https://jsonplaceholder.typicode.com/todos?_page=${page}&_limit=20`
  );

  // Quand les données API changent,
  // on les met dans le state tasks
  useEffect(() => {
    if (data) {
      const realisticTasks = [
        {
          title: "Acheter du lait",
          description: "Passer au supermarché après le travail.",
          priority: "low",
        },
        {
          title: "Préparer la présentation",
          description: "Finaliser les slides pour la réunion de lundi.",
          priority: "high",
        },
        {
          title: "Réviser le chapitre React",
          description: "Lire les hooks et pratiquer les exercices.",
          priority: "medium",
        },
        {
          title: "Répondre aux emails",
          description: "Trier la boîte de réception et répondre aux urgents.",
          priority: "low",
        },
        {
          title: "Planifier la sprint rétro",
          description: "Préparer l'ordre du jour et les points d'amélioration.",
          priority: "medium",
        },
        {
          title: "Faire la lessive",
          description: "Lancer le cycle de lavage et ranger le linge.",
          priority: "low",
        },
        {
          title: "Rédiger le rapport",
          description: "Rassembler les chiffres et finaliser le document.",
          priority: "high",
        },
        {
          title: "Appeler le client",
          description: "Valider le planning de livraison et confirmer la date.",
          priority: "medium",
        },
        {
          title: "Faire de la course",
          description: "Prendre du pain, des œufs et du café.",
          priority: "low",
        },
        {
          title: "Mettre à jour le portfolio",
          description: "Ajouter le dernier projet et corriger la bio.",
          priority: "medium",
        },
        {
          title: "Nettoyer le bureau",
          description: "Range les papiers et jette les déchets inutiles.",
          priority: "low",
        },
        {
          title: "Envoyer le devis",
          description: "Vérifier les coûts et transmettre le document final.",
          priority: "high",
        },
        {
          title: "Préparer le dîner",
          description: "Acheter les ingrédients et cuisiner pour toute la famille.",
          priority: "medium",
        },
        {
          title: "Relire le contrat",
          description: "Vérifier les clauses et les dates de livraison.",
          priority: "high",
        },
        {
          title: "Faire une séance de sport",
          description: "30 minutes de cardio et des étirements.",
          priority: "medium",
        },
        {
          title: "Organiser les fichiers",
          description: "Classer les documents du projet par dossier.",
          priority: "low",
        },
        {
          title: "Vérifier les factures",
          description: "Contrôler les montants et valider le paiement.",
          priority: "high",
        },
        {
          title: "Réserver le billet",
          description: "Comparer les horaires et réserver le vol.",
          priority: "medium",
        },
        {
          title: "Répondre au message du manager",
          description: "Apporter les infos sur l'avancement du projet.",
          priority: "medium",
        },
        {
          title: "Préparer le voyage",
          description: "Faire la liste des affaires à emporter.",
          priority: "low",
        },
      ];

      const mapped = data.map((item, idx) => {
        const template = realisticTasks[idx % realisticTasks.length];

        return {
          id: item.id ?? Date.now() + idx,
          title: template.title,
          description: template.description,
          priority: template.priority,
          completed: !!item.completed,
          userId: item.userId ?? 1,
        };
      });

      setTasks(mapped);
    }
  }, [data]);

  // Détecter connexion / déconnexion Internet
  useEffect(() => {
    function handleOnline() {
      setIsOnline(true);

      showNotification(
        "Connexion Internet rétablie",
        "success"
      );
    }

    function handleOffline() {
      setIsOnline(false);

      showNotification(
        "Vous êtes hors ligne",
        "error"
      );
    }

    window.addEventListener(
      "online",
      handleOnline
    );

    window.addEventListener(
      "offline",
      handleOffline
    );

    return () => {
      window.removeEventListener(
        "online",
        handleOnline
      );

      window.removeEventListener(
        "offline",
        handleOffline
      );
    };
  }, [showNotification]);

  // -------------------------
  // AJOUTER UNE TÂCHE
  // -------------------------

  const handleAdd = useCallback(
    async (form) => {
      try {
        setOperationLoading(true);
        setOperationError("");

        const createdTask =
          await createTask({
            title: form.title,
            description:
              form.description,
            priority: form.priority,
            completed: false,
            userId: 1,
          });

        const newTask = {
          ...createdTask,

          // JSONPlaceholder ne sauvegarde
          // pas réellement les nouvelles tâches.
          // On crée donc un ID local.
          id: Date.now(),

          description:
            form.description,

          priority:
            form.priority,

          completed: false,
        };

        setTasks((oldTasks) => [
          newTask,
          ...oldTasks,
        ]);

        showNotification(
          "Tâche ajoutée avec succès",
          "success"
        );
      } catch (error) {
        setOperationError(
          error.message
        );

        showNotification(
          "Erreur lors de l'ajout",
          "error"
        );
      } finally {
        setOperationLoading(false);
      }
    },
    [showNotification]
  );

  // -------------------------
  // SUPPRIMER UNE TÂCHE
  // -------------------------

  const handleDelete = useCallback(
    async (id) => {
      const confirmed =
        window.confirm(
          "Voulez-vous vraiment supprimer cette tâche ?"
        );

      if (!confirmed) {
        return;
      }

      try {
        setOperationLoading(true);
        setOperationError("");

        await deleteTask(id);

        setTasks((oldTasks) =>
          oldTasks.filter(
            (task) =>
              task.id !== id
          )
        );

        setEditingTask(
          (currentTask) =>
            currentTask?.id === id
              ? null
              : currentTask
        );

        showNotification(
          "Tâche supprimée",
          "success"
        );
      } catch (error) {
        setOperationError(
          error.message
        );

        showNotification(
          "Erreur lors de la suppression",
          "error"
        );
      } finally {
        setOperationLoading(false);
      }
    },
    [showNotification]
  );

  // -------------------------
  // TERMINER / RÉOUVRIR
  // -------------------------

  const handleToggle = useCallback(
    async (taskToToggle) => {
      try {
        setOperationLoading(true);
        setOperationError("");

        const updatedTask = {
          ...taskToToggle,
          completed:
            !taskToToggle.completed,
        };

        await updateTask(
          taskToToggle.id,
          updatedTask
        );

        setTasks((oldTasks) =>
          oldTasks.map((task) =>
            task.id ===
            taskToToggle.id
              ? updatedTask
              : task
          )
        );

        showNotification(
          updatedTask.completed
            ? "Tâche terminée"
            : "Tâche réouverte",
          "success"
        );
      } catch (error) {
        setOperationError(
          error.message
        );

        showNotification(
          "Erreur lors de la modification",
          "error"
        );
      } finally {
        setOperationLoading(false);
      }
    },
    [showNotification]
  );

  // -------------------------
  // CHOISIR UNE TÂCHE À MODIFIER
  // -------------------------

  const handleEdit = useCallback(
    (task) => {
      setEditingTask(task);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    },
    []
  );

  // -------------------------
  // MODIFIER UNE TÂCHE
  // -------------------------

  const handleUpdate = useCallback(
    async (updatedData) => {
      if (!editingTask) {
        return;
      }

      try {
        setOperationLoading(true);
        setOperationError("");

        const updatedTask = {
          ...editingTask,
          ...updatedData,
        };

        await updateTask(
          editingTask.id,
          updatedTask
        );

        setTasks((oldTasks) =>
          oldTasks.map((task) =>
            task.id ===
            editingTask.id
              ? updatedTask
              : task
          )
        );

        setEditingTask(null);

        showNotification(
          "Tâche modifiée",
          "success"
        );
      } catch (error) {
        setOperationError(
          error.message
        );

        showNotification(
          "Erreur lors de la modification",
          "error"
        );
      } finally {
        setOperationLoading(false);
      }
    },
    [
      editingTask,
      showNotification,
    ]
  );

  // Annuler la modification
  const handleCancelEdit =
    useCallback(() => {
      setEditingTask(null);
    }, []);

  // -------------------------
  // STATISTIQUES
  // -------------------------

  const totalCount =
    tasks.length;

  const completedCount =
    useMemo(() => {
      return tasks.filter(
        (task) =>
          task.completed
      ).length;
    }, [tasks]);

  const todoCount =
    totalCount -
    completedCount;

  // -------------------------
  // FILTRAGE + RECHERCHE
  // -------------------------

  const filteredTasks =
    useMemo(() => {
      return tasks.filter(
        (task) => {
          const title =
            task.title || "";

          const matchesSearch =
            title
              .toLowerCase()
              .includes(
                debouncedSearch
                  .toLowerCase()
              );

          const matchesFilter =
            filter === "all" ||
            (filter === "todo" &&
              !task.completed) ||
            (filter ===
              "completed" &&
              task.completed);

          return (
            matchesSearch &&
            matchesFilter
          );
        }
      );
    }, [
      tasks,
      filter,
      debouncedSearch,
    ]);

  // -------------------------
  // CHARGEMENT INITIAL
  // -------------------------

  if (loading) {
    return (
      <div className="app">
        <h1>TaskFlow</h1>

        <p>
          Chargement des tâches...
        </p>
      </div>
    );
  }

  // -------------------------
  // ERREUR API INITIALE
  // -------------------------

  if (error) {
    return (
      <div className="app">
        <h1>TaskFlow</h1>

        <p className="error-message">
          Erreur : {error}
        </p>
      </div>
    );
  }

  // -------------------------
  // AFFICHAGE
  // -------------------------

  return (
    <div className="app">
      <header>
        <div>
          <h1>TaskFlow</h1>

          <p>
            Gestionnaire de tâches
          </p>
        </div>

        <ThemeToggle />
      </header>

      {!isOnline && (
        <p className="offline">
          Vous êtes actuellement hors ligne.
        </p>
      )}

      <TaskForm
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        editingTask={
          editingTask
        }
        onCancelEdit={
          handleCancelEdit
        }
      />

      {operationLoading && (
        <p>
          Opération en cours...
        </p>
      )}

      {operationError && (
        <p className="error-message">
          {operationError}
        </p>
      )}

      <section>
        <h2>Recherche</h2>

        <SearchBar
          value={searchTerm}
          onChange={
            setSearchTerm
          }
        />
      </section>

      <section>
        <h2>Filtres</h2>

        <FilterBar
          filter={filter}
          onFilterChange={
            setFilter
          }
          totalCount={
            totalCount
          }
          todoCount={
            todoCount
          }
          completedCount={
            completedCount
          }
        />
      </section>

      <Stats tasks={tasks} />

      <section>
        <h2>
          Liste des tâches
        </h2>

        <TaskList
          tasks={
            filteredTasks
          }
          onDelete={
            handleDelete
          }
          onToggle={
            handleToggle
          }
          onEdit={
            handleEdit
          }
          disabled={
            operationLoading
          }
        />
      </section>

      <Pagination
        page={page}
        onPageChange={
          setPage
        }
      />
    </div>
  );
}