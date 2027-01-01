import React, {
  createContext,
  type ReactNode,
  useContext,
  useReducer,
  useState,
} from "react";

interface Notification {
  id: number;
  message: string;
  type: "success" | "error" | "info";
}

type Action =
  | { type: "ADD"; payload: Notification }
  | { type: "DISSMISS"; payload: number };

function notificationReducer(state: Notification[], action: Action) {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];
    case "DISSMISS":
      return state.filter((notification) => notification.id !== action.payload);
    default:
      return state;
  }
}

interface NotificaTionContexType {
  notifications: Notification[];
  dissmissNotification: (id: number) => void;
  addNotification: (message: string, type: Notification["type"]) => void;
}

const NotificationContex = createContext<NotificaTionContexType | null>(null);

type NotfcnContProps = {
  children: ReactNode;
};
export default function NotificationContext({
  children,
}: NotfcnContProps) {
  // const [notification, setNotification] = useState <|null>(null)

  const [notifications, dispatch] = useReducer(notificationReducer, []);

  function addNotification(message: string, type: Notification["type"]) {
    const id = Date.now();
    dispatch({
      type: "ADD",
      payload: {
        id,
        type,
        message,
      },
    });
    setTimeout(()=> dispatch({
      type : 'DISSMISS', payload : id
    }), 3000);
  }

  function dissmissNotification(id: number) {
    dispatch({
      type: "DISSMISS",
      payload: id,
    });
  }
  return (
    <NotificationContex.Provider
      value={{ notifications, dissmissNotification, addNotification }}
    >
      {children}
    </NotificationContex.Provider>
  );
}

export function useNotificationContext() {
  const context = useContext(NotificationContex);
  if (!context)
    throw new Error("Notifucation context must be use inside context provider");
  return context ;
}
