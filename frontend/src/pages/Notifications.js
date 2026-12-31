import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  getNotifications, 
  markNotificationAsRead, 
  markAllNotificationsAsRead,
  deleteNotification 
} from '../api';
import { format } from 'date-fns';
import { getCurrentUser } from '../auth/authHelper';
import '../styles/Notifications.css';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isMarkingAll, setIsMarkingAll] = useState(false);

  const currentUser = getCurrentUser();
  const token = localStorage.getItem('token');
  const isLoggedIn = Boolean(token && currentUser);

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'appointment':
        return '📅';
      case 'system':
        return '⚠️';
      case 'reminder':
        return '🔔';
      default:
        return 'ℹ️';
    }
  };

  const safeFormatDate = (dateVal) => {
    try {
      if (!dateVal) return 'Recently';
      const d = new Date(dateVal);
      if (isNaN(d.getTime())) return 'Recently';
      return format(d, 'PPPpp');
    } catch {
      return 'Recently';
    }
  };

  const fetchNotifications = async () => {
    if (!isLoggedIn) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await getNotifications();
      
      // Handle unwrapped response from API interceptor
      let list = [];
      if (response && Array.isArray(response.notifications)) {
        list = response.notifications;
      } else if (response && Array.isArray(response.data?.notifications)) {
        list = response.data.notifications;
      } else if (Array.isArray(response)) {
        list = response;
      } else if (Array.isArray(response?.data)) {
        list = response.data;
      }

      setNotifications(list);
    } catch (err) {
      console.error("Error fetching notifications:", err);
      setError(err?.message || 'Failed to fetch notifications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [isLoggedIn]);

  const handleMarkAsRead = async (id) => {
    try {
      await markNotificationAsRead(id);
      setNotifications(prev => 
        prev.map(notif => 
          notif._id === id ? { ...notif, read: true } : notif
        )
      );
    } catch (err) {
      console.error("Error marking as read:", err);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      setIsMarkingAll(true);
      await markAllNotificationsAsRead();
      setNotifications(prev => prev.map(notif => ({ ...notif, read: true })));
    } catch (err) {
      console.error("Error marking all as read:", err);
    } finally {
      setIsMarkingAll(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNotification(id);
      setNotifications(prev => prev.filter(notif => notif._id !== id));
    } catch (err) {
      console.error("Error deleting notification:", err);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="notifications-container">
        <h1>Notifications</h1>
        <div className="no-notifications" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔔</div>
          <h2>Sign in to view your notifications</h2>
          <p style={{ color: '#666', margin: '12px 0 24px' }}>
            Log in to your account to view appointment updates, skin scan reminders, and system alerts.
          </p>
          <Link 
            to="/Login" 
            style={{
              display: 'inline-block',
              background: '#176b53',
              color: 'white',
              padding: '10px 24px',
              borderRadius: '25px',
              textDecoration: 'none',
              fontWeight: '600'
            }}
          >
            Log In Now
          </Link>
        </div>
      </div>
    );
  }

  if (loading) return <div className="loading">Loading notifications...</div>;
  if (error) return <div className="error">{error}</div>;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="notifications-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ margin: 0 }}>Notifications</h1>
          <span style={{ fontSize: '13px', color: '#666' }}>
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
          </span>
        </div>

        {unreadCount > 0 && (
          <button 
            type="button"
            onClick={handleMarkAllRead}
            disabled={isMarkingAll}
            style={{
              background: '#f0fdf4',
              color: '#166534',
              border: '1px solid #bbf7d0',
              padding: '8px 16px',
              borderRadius: '20px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '13px'
            }}
          >
            {isMarkingAll ? 'Marking...' : 'Mark all as read'}
          </button>
        )}
      </div>
      
      {notifications.length === 0 ? (
        <div className="no-notifications">
          <p>You don't have any notifications yet.</p>
        </div>
      ) : (
        <div className="notifications-list">
          {notifications.map(notification => (
            <div 
              key={notification._id} 
              className={`notification-item ${notification.read ? 'read' : 'unread'}`}
            >
              <div className="notification-content">
                <div className="notification-header">
                  <span className="notification-icon">
                    {getNotificationIcon(notification.type)}
                  </span>
                  <h3>{notification.title}</h3>
                </div>
                <p>{notification.message}</p>
                <small>{safeFormatDate(notification.createdAt)}</small>
              </div>
              
              <div className="notification-actions">
                {!notification.read && (
                  <button 
                    onClick={() => handleMarkAsRead(notification._id)}
                    className="btn-mark-read"
                  >
                    Mark as Read
                  </button>
                )}
                <button 
                  onClick={() => handleDelete(notification._id)}
                  className="btn-delete"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
