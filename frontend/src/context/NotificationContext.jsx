import { createContext, useContext, useState, useCallback, useMemo } from "react";

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const showNotification = useCallback((message, type = "success") => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 4000);
  }, []);

  const value = useMemo(
    () => ({ notifications, showNotification }),
    [notifications, showNotification]
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`flex items-center gap-3 rounded-2xl border px-5 py-4 shadow-glass backdrop-blur-xl transition-all duration-300 animate-slide-in ${
              n.type === "success"
                ? "border-emerald-500/20 bg-emerald-950/80 text-emerald-200"
                : n.type === "error"
                ? "border-rose-500/20 bg-rose-950/80 text-rose-200"
                : "border-brand-500/20 bg-brand-950/80 text-brand-200"
            }`}
          >
            <span className="text-sm font-medium">{n.message}</span>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotification must be used within NotificationProvider");
  }
  return context;
};
