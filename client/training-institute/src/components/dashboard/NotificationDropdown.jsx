import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import BorderedIcon from '../common/BorderedIcon';
import { FiBell, FiVideo, FiCreditCard, FiFileText, FiInbox } from 'react-icons/fi';

const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Dummy notifications
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'live', title: 'Live Class Starting Soon', message: 'System Design with Mr. Sharma starts in 15 mins.', time: '15m ago', isRead: false },
    { id: 2, type: 'payment', title: 'Payment Successful', message: 'Your Premium Subscription has been activated.', time: '2h ago', isRead: false },
    { id: 3, type: 'assignment', title: 'Assignment Due', message: 'Data Science Assignment is due tomorrow.', time: '1d ago', isRead: false },
    { id: 4, type: 'system', title: 'New Course Added', message: 'Mastering Next.js 14 is now available.', time: '2d ago', isRead: true }
  ]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
    setUnreadCount(0);
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'live': return { icon: FiVideo, color: 'danger' };
      case 'payment': return { icon: FiCreditCard, color: 'success' };
      case 'assignment': return { icon: FiFileText, color: 'warning' };
      default: return { icon: FiBell, color: 'primary' };
    }
  };

  return (
    <div style={{ position: 'relative' }} ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          background: 'transparent', border: 'none', cursor: 'pointer', 
          position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}
        aria-label="Notifications"
      >
        <BorderedIcon 
          icon={FiBell} 
          size="sm" 
          variant="rounded" 
          badge={unreadCount > 0 ? unreadCount : undefined} 
        />
      </button>

      {isOpen && (
        <div style={{ 
          position: 'absolute', top: 'calc(100% + 8px)', right: '-10px', width: '380px', 
          background: '#ffffff', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', 
          border: '1px solid #e2e8f0', zIndex: 100, overflow: 'hidden', animation: 'fadeIn 0.2s ease-out'
        }}>
          
          <div style={{ padding: '20px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
            <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--navy)', fontWeight: 700 }}>Notifications</h3>
            {unreadCount > 0 && (
              <button onClick={markAllAsRead} style={{ background: 'transparent', border: 'none', color: '#3b82f6', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}>
                Mark all as read
              </button>
            )}
          </div>

          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {notifications.length === 0 ? (
              <div style={{ padding: '40px 20px', textAlign: 'center', color: '#64748b' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
                  <BorderedIcon icon={FiInbox} size="md" variant="rounded" color="ghost" />
                </div>
                No new notifications
              </div>
            ) : (
              notifications.map((notif) => {
                const { icon, color } = getNotificationIcon(notif.type);
                return (
                  <div 
                    key={notif.id} 
                    onClick={() => markAsRead(notif.id)}
                    style={{ 
                      padding: '16px 20px', display: 'flex', gap: '16px', borderBottom: '1px solid #f1f5f9', cursor: 'pointer',
                      background: notif.isRead ? '#ffffff' : '#f8fafc', transition: 'background 0.2s', alignItems: 'flex-start'
                    }}
                  >
                    <BorderedIcon icon={icon} size="sm" variant="rounded" color={color} />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                        <h4 style={{ margin: 0, fontSize: '0.95rem', color: notif.isRead ? '#475569' : 'var(--navy)', fontWeight: notif.isRead ? 600 : 700 }}>{notif.title}</h4>
                        <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 500, whiteSpace: 'nowrap', marginLeft: '8px' }}>{notif.time}</span>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b', lineHeight: 1.4 }}>{notif.message}</p>
                    </div>
                    {!notif.isRead && (
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary, #e6223b)', marginTop: '6px' }}></div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div style={{ padding: '12px', borderTop: '1px solid #e2e8f0', textAlign: 'center', background: '#f8fafc' }}>
            <button 
              onClick={() => { setIsOpen(false); navigate('/dashboard/notifications'); }} 
              style={{ background: 'transparent', border: 'none', color: '#3b82f6', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', width: '100%' }}
            >
              View All Notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;
