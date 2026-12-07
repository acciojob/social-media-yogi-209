import React from 'react';
import { useAppContext } from '../context/AppContext';

const NotificationsPage = () => {
  const { notifications, refreshNotifications } = useAppContext();

  return (
    <section className="notifications-page">
      <h2>Notifications</h2>
      <button
        type="button"
        className="button"
        onClick={refreshNotifications}
      >
        Refresh Notifications
      </button>

      <section className="notificationsList">
        {notifications.map((notif) => (
          <div key={notif.id} className="notification-item">
            {notif.text}
          </div>
        ))}
      </section>
    </section>
  );
};

export default NotificationsPage;
