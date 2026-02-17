# Practical Example: Real-Time Notifications for Medical Dashboard

This guide shows you **exactly** how to implement real-time notifications step-by-step.

## 🎯 Quick Answer

**SWR alone is NOT enough for true real-time notifications**, but you can:

1. **Use SWR Polling** - For near real-time (5-30 second delays) ✅ Simple
2. **Use WebSockets** - For true real-time (instant) ✅ Best for medical
3. **Use Hybrid** - SWR + WebSockets (recommended) ✅ Best of both worlds

---

## 🚀 Step-by-Step Implementation

### Option A: Quick Start with SWR Polling (10 minutes)

#### Step 1: Create Notifications Context

```typescript
// src/context/MedicalContext/NotificationsContext.tsx
import { createContext, useState, useEffect, ReactNode } from 'react';
import useSWR from 'swr';
import { getFetcher, putFetcher } from 'src/api/globalFetcher';
import { useToast } from 'src/hooks/use-toast';

interface Notification {
  id: number;
  type: 'appointment' | 'emergency' | 'prescription' | 'lab_result';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

interface NotificationsContextType {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  markAsRead: (id: number) => void;
  markAllAsRead: () => void;
}

export const NotificationsContext = createContext<NotificationsContextType>(
  {} as NotificationsContextType
);

export const NotificationsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [previousNotificationIds, setPreviousNotificationIds] = useState<Set<number>>(new Set());
  const { toast } = useToast();
  const userId = localStorage.getItem('userId'); // Get from your auth context

  // Poll every 10 seconds
  const { data, error, isLoading, mutate } = useSWR(
    userId ? `/api/medical/notifications?userId=${userId}` : null,
    getFetcher,
    {
      refreshInterval: 10000, // 10 seconds
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
      onSuccess: (data) => {
        const newNotifications = data.data || [];
        const currentIds = new Set(newNotifications.map((n: Notification) => n.id));
        
        // Find new notifications
        const newItems = newNotifications.filter(
          (n: Notification) => !previousNotificationIds.has(n.id)
        );
        
        // Show toast for new notifications
        newItems.forEach((notification: Notification) => {
          toast({
            title: notification.title,
            description: notification.message,
            variant: notification.priority === 'critical' ? 'destructive' : 'default',
          });
        });
        
        setNotifications(newNotifications);
        setPreviousNotificationIds(currentIds);
      },
    }
  );

  useEffect(() => {
    if (data) {
      setNotifications(data.data || []);
    }
  }, [data]);

  const markAsRead = async (id: number) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
    await mutate(putFetcher(`/api/medical/notifications/${id}/read`, {}));
  };

  const markAllAsRead = async () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    await mutate(putFetcher('/api/medical/notifications/read-all', {}));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationsContext.Provider
      value={{
        notifications,
        unreadCount,
        loading: isLoading,
        markAsRead,
        markAllAsRead,
      }}
    >
      {children}
    </NotificationsContext.Provider>
  );
};
```

#### Step 2: Wrap App with Provider

```typescript
// src/main.tsx or src/App.tsx
import { NotificationsProvider } from 'src/context/MedicalContext/NotificationsContext';

<NotificationsProvider>
  <App />
</NotificationsProvider>
```

#### Step 3: Update Notifications Component

```typescript
// src/layouts/full/vertical/header/Notifications.tsx
import { useContext } from 'react';
import { NotificationsContext } from 'src/context/MedicalContext/NotificationsContext';
import { Badge } from 'src/components/ui/badge';
import { Icon } from '@iconify/react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from 'src/components/ui/dropdown-menu';
import { Button } from 'src/components/ui/button';
import SimpleBar from 'simplebar-react';

const Notifications = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead } =
    useContext(NotificationsContext);

  return (
    <div className="relative group/menu">
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger className="outline-none">
          <div className="relative">
            <span className="h-10 w-10 hover:bg-lightprimary text-darklink dark:text-white rounded-full flex justify-center items-center cursor-pointer">
              <Icon icon="solar:bell-bing-line-duotone" height={20} />
            </span>

            {unreadCount > 0 && (
              <span className="rounded-full absolute end-1 top-1 bg-error text-[10px] h-4 w-4 flex justify-center items-center text-white">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-screen sm:w-[360px] py-6 rounded-sm">
          <div className="flex items-center px-6 justify-between">
            <h3 className="mb-0 text-lg font-semibold">Notifications</h3>
            {unreadCount > 0 && <Badge>{unreadCount} new</Badge>}
          </div>

          <SimpleBar className="max-h-80 mt-3">
            {notifications.length === 0 ? (
              <div className="px-6 py-8 text-center text-muted-foreground">
                No notifications
              </div>
            ) : (
              notifications.map((notification) => (
                <DropdownMenuItem
                  key={notification.id}
                  className={`px-6 py-3 flex justify-between items-center bg-hover w-full ${
                    !notification.read ? 'bg-lightprimary/50' : ''
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-center w-full gap-3">
                    <div className="h-11 w-11 flex-shrink-0 rounded-full bg-lightprimary flex justify-center items-center">
                      <Icon icon="solar:bell-bing-line-duotone" height={20} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <h5 className="mb-1 text-15 font-semibold">{notification.title}</h5>
                      <div className="text-sm text-bodytext">{notification.message}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {new Date(notification.timestamp).toLocaleString()}
                      </div>
                    </div>
                    {!notification.read && (
                      <div className="h-2 w-2 rounded-full bg-primary" />
                    )}
                  </div>
                </DropdownMenuItem>
              ))
            )}
          </SimpleBar>

          {notifications.length > 0 && (
            <div className="pt-5 px-6">
              <Button onClick={markAllAsRead} variant="outline" className="w-full">
                Mark All as Read
              </Button>
            </div>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default Notifications;
```

**✅ Done!** You now have polling-based notifications (updates every 10 seconds).

---

### Option B: True Real-Time with WebSockets (30 minutes)

#### Step 1: Install Socket.IO Client

```bash
npm install socket.io-client
```

#### Step 2: Create WebSocket Hook

```typescript
// src/hooks/useWebSocket.ts
import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';

interface UseWebSocketOptions {
  url: string;
  enabled?: boolean;
  onMessage?: (data: any) => void;
  onConnect?: () => void;
  onDisconnect?: () => void;
}

export const useWebSocket = ({
  url,
  enabled = true,
  onMessage,
  onConnect,
  onDisconnect,
}: UseWebSocketOptions) => {
  const [isConnected, setIsConnected] = useState(false);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const socket = io(url, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      setIsConnected(true);
      onConnect?.();
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
      onDisconnect?.();
    });

    socket.on('message', (data) => {
      onMessage?.(data);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [url, enabled]);

  const subscribe = (event: string, callback: (data: any) => void) => {
    socketRef.current?.on(event, callback);
  };

  const unsubscribe = (event: string) => {
    socketRef.current?.off(event);
  };

  return { isConnected, subscribe, unsubscribe };
};
```

#### Step 3: Create Real-Time Notifications Context

```typescript
// src/context/MedicalContext/RealtimeNotificationsContext.tsx
import { createContext, useState, useEffect, ReactNode } from 'react';
import { useWebSocket } from 'src/hooks/useWebSocket';
import { useToast } from 'src/hooks/use-toast';
import useSWR from 'swr';
import { getFetcher, putFetcher } from 'src/api/globalFetcher';

interface Notification {
  id: number;
  type: 'appointment' | 'emergency' | 'prescription' | 'lab_result';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

interface RealtimeNotificationsContextType {
  notifications: Notification[];
  unreadCount: number;
  isConnected: boolean;
  markAsRead: (id: number) => void;
  markAllAsRead: () => void;
}

export const RealtimeNotificationsContext = createContext<RealtimeNotificationsContextType>(
  {} as RealtimeNotificationsContextType
);

export const RealtimeNotificationsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const { toast } = useToast();
  const userId = localStorage.getItem('userId');

  // Initial load with SWR
  const { data, mutate } = useSWR(
    userId ? `/api/medical/notifications?userId=${userId}` : null,
    getFetcher
  );

  useEffect(() => {
    if (data) {
      setNotifications(data.data || []);
    }
  }, [data]);

  // WebSocket for real-time
  const { isConnected, subscribe, unsubscribe } = useWebSocket({
    url: import.meta.env.VITE_WS_URL || 'ws://localhost:3001',
    enabled: !!userId,
    onMessage: (notification: Notification) => {
      setNotifications(prev => [notification, ...prev]);
      toast({
        title: notification.title,
        description: notification.message,
        variant: notification.priority === 'critical' ? 'destructive' : 'default',
      });
      mutate();
    },
  });

  // Subscribe to user notifications
  useEffect(() => {
    if (isConnected && userId) {
      subscribe(`notifications:${userId}`, (notification: Notification) => {
        setNotifications(prev => [notification, ...prev]);
        toast({
          title: notification.title,
          description: notification.message,
        });
        mutate();
      });

      // Subscribe to emergency alerts
      subscribe('medical:emergency', (notification: Notification) => {
        setNotifications(prev => [notification, ...prev]);
        toast({
          title: '🚨 Emergency Alert',
          description: notification.message,
          variant: 'destructive',
        });
        mutate();
      });
    }

    return () => {
      if (userId) {
        unsubscribe(`notifications:${userId}`);
        unsubscribe('medical:emergency');
      }
    };
  }, [isConnected, userId]);

  const markAsRead = async (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    await mutate(putFetcher(`/api/medical/notifications/${id}/read`, {}));
  };

  const markAllAsRead = async () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    await mutate(putFetcher('/api/medical/notifications/read-all', {}));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <RealtimeNotificationsContext.Provider
      value={{
        notifications,
        unreadCount,
        isConnected,
        markAsRead,
        markAllAsRead,
      }}
    >
      {children}
    </RealtimeNotificationsContext.Provider>
  );
};
```

#### Step 4: Update Notifications Component (same as Option A, but use RealtimeNotificationsContext)

---

## 🎯 Which Option to Choose?

| Scenario | Recommendation |
|----------|---------------|
| **Quick prototype** | Option A (SWR Polling) |
| **Production medical app** | Option B (WebSockets) |
| **Best performance** | Option B (WebSockets) |
| **Simple setup** | Option A (SWR Polling) |

---

## ✅ Testing Checklist

- [ ] Notifications appear in dropdown
- [ ] Unread count badge shows correctly
- [ ] Toast notifications appear for new items
- [ ] Mark as read works
- [ ] Mark all as read works
- [ ] Real-time updates work (WebSocket)
- [ ] Connection status indicator works

---

## 🐛 Common Issues

### Issue: Notifications not updating
**Solution**: Check SWR refreshInterval or WebSocket connection

### Issue: Too many API calls
**Solution**: Increase refreshInterval or use WebSockets

### Issue: WebSocket not connecting
**Solution**: Check VITE_WS_URL environment variable

---

**That's it!** You now have real-time notifications! 🎉

For medical projects, **Option B (WebSockets) is recommended** for instant emergency alerts.
