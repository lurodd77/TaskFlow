import {
  createContext,
  useContext,
  useState,
} from "react";

const NotificationContext =
  createContext();

export function NotificationProvider({
  children,
}) {
  const [
    notification,
    setNotification,
  ] = useState(null);

  function showNotification(
    message,
    type = "success"
  ) {
    setNotification({
      message,
      type,
    });

    setTimeout(() => {
      setNotification(null);
    }, 2500);
  }

  return (
    <NotificationContext.Provider
      value={{
        showNotification,
      }}
    >
      {children}

      {notification && (
        <div
          className={`toast ${notification.type}`}
        >
          {notification.message}
        </div>
      )}
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  return useContext(
    NotificationContext
  );
}