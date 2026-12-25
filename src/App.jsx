import { useState } from "react";
import Card from "./components/Card";
import initialData from "./data/data";

function App() {
  const [notifications, setNotifications] = useState(initialData);

  const count = notifications.filter(
    (item) => item.unread
  ).length;

  function markAllAsRead() {
    setNotifications(
      notifications.map((item) => ({
        ...item,
        unread: false
      }))
    );
  }

  function markAsRead(id) {
    setNotifications(
      notifications.map((item) =>
        item.id === id
          ? { ...item, unread: false }
          : item
      )
    );
  }

  return (
    <main className="container">
      <Card
        data={notifications}
        count={count}
        onMarkAll={markAllAsRead}
        onRead={markAsRead}
      />
    </main>
  );
}

export default App;