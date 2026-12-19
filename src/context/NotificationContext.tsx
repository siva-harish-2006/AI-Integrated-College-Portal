import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

export interface ModuleNotification {
  id: string;
  module: string; // e.g. 'exampapers', 'hallticket', 'arrear', 'feedback'
  title: string;
  courseCode?: string;
  courseName?: string;
  date?: string;
  details?: string;
  createdAt: string;
}

const STORAGE_KEY_NOTIFICATIONS = 'kare_sis_notifications_v2';
const STORAGE_KEY_READ_IDS = 'kare_sis_read_ids_v2';

// Canonical mapping to resolve differences like 'examPapers' vs 'exampapers'
const MODULE_ALIASES: Record<string, string> = {
  exampapers: 'exampapers',
  exampaper: 'exampapers',
  exam: 'exampapers',
  hallticket: 'hallticket',
  halltickets: 'hallticket',
  arrear: 'arrear',
  arrears: 'arrear',
  arrearreg: 'arrear',
  arrearregistration: 'arrear',
  feedback: 'feedback',
  coursefeedback: 'feedback',
  coursereg: 'coursereg',
  courseregistration: 'coursereg',
  semesterattendance: 'semester-attendance',
  semestermarks: 'semester-marks',
  semesterregistration: 'semester-registration'
};

export function canonicalModule(mod: string): string {
  if (!mod) return '';
  const norm = mod.toLowerCase().replace(/[-_\s]/g, '');
  return MODULE_ALIASES[norm] || norm;
}

interface NotificationContextType {
  notifications: ModuleNotification[];
  readIds: string[];
  unreadItems: ModuleNotification[];
  hasUnread: (module: string) => boolean;
  getUnreadForModule: (module: string) => ModuleNotification[];
  getAllForModule: (module: string) => ModuleNotification[];
  isRead: (id: string) => boolean;
  markAsRead: (id: string) => void;
  markModuleAsRead: (module: string) => void;
  addNewUpdate: (update: {
    module: string;
    title?: string;
    id?: string;
    courseCode?: string;
    courseName?: string;
    date?: string;
    details?: string;
  }) => ModuleNotification;
  clearNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | null>(null);

export function NotificationProvider({ children }: { children: ReactNode }) {
  // One-time cleanup of legacy keys from previous runs
  useEffect(() => {
    try {
      localStorage.removeItem('kare_sis_read_notifications_v1');
      localStorage.removeItem('kare_sis_custom_updates_v1');
      localStorage.removeItem('kare_sis_notifications_v1');
    } catch {
      // ignore
    }
  }, []);

  // Notifications: EMPTY ARRAY by default. Never seed with unread notifications.
  const [notifications, setNotifications] = useState<ModuleNotification[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_NOTIFICATIONS);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Read IDs: Stored in localStorage
  const [readIds, setReadIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_READ_IDS);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Persist notifications
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_NOTIFICATIONS, JSON.stringify(notifications));
    } catch (e) {
      console.warn('Failed to save notifications to localStorage', e);
    }
  }, [notifications]);

  // Persist readIds
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_READ_IDS, JSON.stringify(readIds));
    } catch (e) {
      console.warn('Failed to save read IDs to localStorage', e);
    }
  }, [readIds]);

  const isRead = useCallback(
    (id: string) => {
      return readIds.includes(id);
    },
    [readIds]
  );

  const unreadItems = notifications.filter((item) => !readIds.includes(item.id));

  // Determine NEW badge visibility strictly from:
  // notifications.some(n => n.module === currentModule && !readIds.includes(n.id))
  const hasUnread = useCallback(
    (module: string): boolean => {
      const target = canonicalModule(module);
      return notifications.some(
        (n) => canonicalModule(n.module) === target && !readIds.includes(n.id)
      );
    },
    [notifications, readIds]
  );

  const getUnreadForModule = useCallback(
    (module: string) => {
      const target = canonicalModule(module);
      return notifications.filter(
        (item) => canonicalModule(item.module) === target && !readIds.includes(item.id)
      );
    },
    [notifications, readIds]
  );

  const getAllForModule = useCallback(
    (module: string) => {
      const target = canonicalModule(module);
      return notifications.filter((item) => canonicalModule(item.module) === target);
    },
    [notifications]
  );

  const markAsRead = useCallback((id: string) => {
    if (!id) return;
    setReadIds((prev) => {
      if (prev.includes(id)) return prev;
      return [...prev, id];
    });
  }, []);

  const markModuleAsRead = useCallback(
    (module: string) => {
      const target = canonicalModule(module);
      const unread = notifications.filter(
        (item) => canonicalModule(item.module) === target && !readIds.includes(item.id)
      );
      if (unread.length === 0) return;

      const unreadIds = unread.map((u) => u.id);
      setReadIds((prev) => {
        const merged = new Set([...prev, ...unreadIds]);
        return Array.from(merged);
      });
    },
    [notifications, readIds]
  );

  const addNewUpdate = useCallback(
    (update: {
      module: string;
      title?: string;
      id?: string;
      courseCode?: string;
      courseName?: string;
      date?: string;
      details?: string;
    }) => {
      const canonical = canonicalModule(update.module);
      const newId = update.id || `${canonical}-${Date.now()}`;
      const newNotification: ModuleNotification = {
        id: newId,
        module: canonical,
        title: update.title || `New update for ${canonical}`,
        courseCode: update.courseCode,
        courseName: update.courseName,
        date: update.date,
        details: update.details,
        createdAt: new Date().toISOString()
      };

      // Add to notifications
      setNotifications((prev) => [newNotification, ...prev]);

      // Ensure this new notification is unread (remove from readIds if previously existed)
      setReadIds((prev) => prev.filter((id) => id !== newId));

      return newNotification;
    },
    []
  );

  const clearNotifications = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY_NOTIFICATIONS);
      localStorage.removeItem(STORAGE_KEY_READ_IDS);
    } catch {
      // ignore
    }
    setNotifications([]);
    setReadIds([]);
  }, []);

  // Expose programmatic test hooks on window for developer testing
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const win = window as unknown as {
        createNotification?: (
          module: string,
          title?: string,
          id?: string,
          extra?: Partial<ModuleNotification>
        ) => ModuleNotification;
        markAsRead?: (id: string) => void;
        markModuleAsRead?: (module: string) => void;
        hasUnread?: (module: string) => boolean;
        clearNotifications?: () => void;
        kareSIS?: unknown;
      };

      win.createNotification = (
        module: string,
        title?: string,
        id?: string,
        extra?: Partial<ModuleNotification>
      ) => {
        return addNewUpdate({
          module,
          title: title || `New Update: ${module}`,
          id,
          ...extra
        });
      };

      win.markAsRead = markAsRead;
      win.markModuleAsRead = markModuleAsRead;
      win.hasUnread = hasUnread;
      win.clearNotifications = clearNotifications;

      win.kareSIS = {
        notifications,
        readIds,
        unreadItems,
        hasUnread,
        markAsRead,
        markModuleAsRead,
        createNotification: win.createNotification,
        clearNotifications
      };
    }
  }, [
    notifications,
    readIds,
    unreadItems,
    hasUnread,
    markAsRead,
    markModuleAsRead,
    addNewUpdate,
    clearNotifications
  ]);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        readIds,
        unreadItems,
        hasUnread,
        getUnreadForModule,
        getAllForModule,
        isRead,
        markAsRead,
        markModuleAsRead,
        addNewUpdate,
        clearNotifications
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}
