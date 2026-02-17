# Real-Time Notifications Guide

## 🎯 Overview

**SWR alone is NOT sufficient for true real-time notifications**, but it can be combined with other technologies for a complete solution. This guide explains:

1. **SWR's Real-Time Capabilities** (limited but useful)
2. **True Real-Time Solutions** (WebSockets, SSE)
3. **Hybrid Approach** (SWR + WebSockets)
4. **Medical Project Examples**

---

## 📊 SWR's Real-Time Capabilities

### ✅ What SWR CAN Do:

1. **Polling** - Check for updates at intervals
2. **Revalidation on Focus** - Refresh when user returns to tab
3. **Revalidation on Reconnect** - Refresh when network reconnects
4. **Optimistic Updates** - Instant UI updates

### ❌ What SWR CANNOT Do:

1. **True Real-Time** - No instant push notifications
2. **WebSocket Support** - Not built-in
3. **Server-Sent Events** - Not built-in
4. **Instant Updates** - Requires polling interval

---

## 🔄 Option 1: SWR Polling (Near Real-Time)

**Best for**: Updates every 5-30 seconds are acceptable

### Implementation

```typescript
// src/context/MedicalContext/NotificationsContext.tsx
import { createContext, useState, useEffect, ReactNode } from 'react';
import useSWR from 'swr';
import { getFetcher } from 'src/api/globalFetcher';
import { useToast } from 'src/hooks/use-toast';

interface Notification {
  id: number;
  type: 'appointment' | 'emergency' | 'prescription' | 'lab_result';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  patientId?: number;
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
  const [previousCount, setPreviousCount] = useState(0);
  const { toast } = useToast();

  // Poll every 10 seconds for new notifications
  const { data, error, isLoading, mutate } = useSWR(
    '/api/medical/notifications',
    getFetcher,
    {
      refreshInterval: 10000, // 10 seconds
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
      onSuccess: (data) => {
        const newNotifications = data.data || [];
        const newCount = newNotifications.filter((n: Notification) => !n.read).length;
        
        // Show toast for new notifications
        if (newCount > previousCount && previousCount > 0) {
          const newItems = newNotifications.filter(
            (n: Notification) => !notifications.find(existing => existing.id === n.id)
          );
          
          newItems.forEach((notification: Notification) => {
            toast({
              title: notification.title,
              description: notification.message,
              variant: notification.type === 'emergency' ? 'destructive' : 'default',
            });
          });
        }
        
        setNotifications(newNotifications);
        setPreviousCount(newCount);
      },
    }
  );

  useEffect(() => {
    if (data) {
      setNotifications(data.data || []);
    }
  }, [data]);

  const markAsRead = async (id: number) => {
    // Optimistic update
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
    
    // Update on server
    await mutate();
  };

  const markAllAsRead = async () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    await mutate();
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

### Pros & Cons

**Pros:**
- ✅ Simple to implement
- ✅ Works with existing SWR setup
- ✅ No additional infrastructure needed

**Cons:**
- ❌ Not truly real-time (10-second delay)
- ❌ Increased server load (constant polling)
- ❌ Battery drain on mobile devices

---

## ⚡ Option 2: WebSockets (True Real-Time)

**Best for**: Instant notifications, chat, live updates

### Installation

```bash
npm install socket.io-client
# or
npm install ws
```

### Implementation

#### Step 1: Create WebSocket Hook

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
  onError?: (error: Error) => void;
}

export const useWebSocket = ({
  url,
  enabled = true,
  onMessage,
  onConnect,
  onDisconnect,
  onError,
}: UseWebSocketOptions) => {
  const [isConnected, setIsConnected] = useState(false);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!enabled) return;

    // Initialize socket connection
    const socket = io(url, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    socketRef.current = socket;

    // Connection events
    socket.on('connect', () => {
      setIsConnected(true);
      onConnect?.();
      console.log('WebSocket connected');
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
      onDisconnect?.();
      console.log('WebSocket disconnected');
    });

    socket.on('error', (error) => {
      onError?.(error);
      console.error('WebSocket error:', error);
    });

    // Listen for messages
    socket.on('message', (data) => {
      onMessage?.(data);
    });

    // Cleanup
    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [url, enabled]);

  const sendMessage = (event: string, data: any) => {
    if (socketRef.current?.connected) {
      socketRef.current.emit(event, data);
    }
  };

  const subscribe = (event: string, callback: (data: any) => void) => {
    socketRef.current?.on(event, callback);
  };

  const unsubscribe = (event: string) => {
    socketRef.current?.off(event);
  };

  return {
    isConnected,
    sendMessage,
    subscribe,
    unsubscribe,
    socket: socketRef.current,
  };
};
```

#### Step 2: Create Real-Time Notifications Context

```typescript
// src/context/MedicalContext/RealtimeNotificationsContext.tsx
import { createContext, useState, useEffect, ReactNode } from 'react';
import { useWebSocket } from 'src/hooks/useWebSocket';
import { useToast } from 'src/hooks/use-toast';
import useSWR from 'swr';
import { getFetcher, putFetcher } from 'src/api/globalFetcher';

interface Notification {
  id: number;
  type: 'appointment' | 'emergency' | 'prescription' | 'lab_result' | 'patient_admission';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  patientId?: number;
  appointmentId?: number;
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
  const userId = localStorage.getItem('userId'); // Get from auth context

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

  // WebSocket connection for real-time updates
  const { isConnected, subscribe, unsubscribe } = useWebSocket({
    url: import.meta.env.VITE_WS_URL || 'ws://localhost:3001',
    enabled: !!userId,
    onMessage: (notification: Notification) => {
      // Add new notification
      setNotifications(prev => [notification, ...prev]);
      
      // Show toast notification
      toast({
        title: notification.title,
        description: notification.message,
        variant: notification.priority === 'critical' ? 'destructive' : 'default',
      });

      // Play sound for critical notifications
      if (notification.priority === 'critical') {
        playNotificationSound();
      }

      // Update SWR cache
      mutate();
    },
    onConnect: () => {
      console.log('Notifications WebSocket connected');
    },
    onDisconnect: () => {
      console.log('Notifications WebSocket disconnected');
    },
  });

  // Subscribe to user-specific notification channel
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

      // Subscribe to global medical alerts
      subscribe('medical:emergency', (notification: Notification) => {
        setNotifications(prev => [notification, ...prev]);
        toast({
          title: '🚨 Emergency Alert',
          description: notification.message,
          variant: 'destructive',
        });
        playNotificationSound();
        mutate();
      });
    }

    return () => {
      unsubscribe(`notifications:${userId}`);
      unsubscribe('medical:emergency');
    };
  }, [isConnected, userId]);

  const markAsRead = async (id: number) => {
    // Optimistic update
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );

    // Update on server
    try {
      await mutate(putFetcher(`/api/medical/notifications/${id}/read`, {}));
    } catch (error) {
      console.error('Failed to mark as read:', error);
    }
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

// Helper function to play notification sound
const playNotificationSound = () => {
  const audio = new Audio('/sounds/notification.mp3');
  audio.play().catch(err => console.error('Failed to play sound:', err));
};
```

#### Step 3: Update Notifications Component

```typescript
// src/layouts/full/vertical/header/Notifications.tsx
import { useContext } from 'react';
import { RealtimeNotificationsContext } from 'src/context/MedicalContext/RealtimeNotificationsContext';
import { Badge } from 'src/components/ui/badge';
import { Icon } from '@iconify/react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from 'src/components/ui/dropdown-menu';
import { Button } from 'src/components/ui/button';
import SimpleBar from 'simplebar-react';

const Notifications = () => {
  const { notifications, unreadCount, isConnected, markAsRead, markAllAsRead } =
    useContext(RealtimeNotificationsContext);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'appointment': return 'solar:calendar-line-duotone';
      case 'emergency': return 'solar:danger-triangle-line-duotone';
      case 'prescription': return 'solar:document-medicine-line-duotone';
      case 'lab_result': return 'solar:clipboard-list-line-duotone';
      default: return 'solar:bell-bing-line-duotone';
    }
  };

  const getNotificationColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-lighterror text-error';
      case 'high': return 'bg-lightwarning text-warning';
      case 'medium': return 'bg-lightprimary text-primary';
      default: return 'bg-lightsecondary text-secondary';
    }
  };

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

            {!isConnected && (
              <span className="rounded-full absolute end-1 bottom-1 bg-warning h-2 w-2" title="Disconnected" />
            )}
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-screen sm:w-[360px] py-6 rounded-sm">
          <div className="flex items-center px-6 justify-between">
            <h3 className="mb-0 text-lg font-semibold">Notifications</h3>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && <Badge>{unreadCount} new</Badge>}
              {!isConnected && (
                <Badge variant="warning" className="text-xs">Offline</Badge>
              )}
            </div>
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
                  className={`px-6 py-3 flex justify-between items-center bg-hover group/link w-full ${
                    !notification.read ? 'bg-lightprimary/50' : ''
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-center w-full gap-3">
                    <div className={`h-11 w-11 flex-shrink-0 rounded-full flex justify-center items-center ${getNotificationColor(notification.priority)}`}>
                      <Icon icon={getNotificationIcon(notification.type)} height={20} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h5 className="mb-1 text-15 font-semibold group-hover/link:text-primary line-clamp-1">
                        {notification.title}
                      </h5>
                      <div className="text-sm text-bodytext line-clamp-2">
                        {notification.message}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {new Date(notification.timestamp).toLocaleString()}
                      </div>
                    </div>

                    {!notification.read && (
                      <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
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

---

## 🔀 Option 3: Hybrid Approach (SWR + WebSockets)

**Best for**: Best of both worlds - caching + real-time

### Strategy

1. **SWR** for initial data load and caching
2. **WebSocket** for real-time updates
3. **mutate()** to update SWR cache when WebSocket receives data

### Implementation

```typescript
// src/context/MedicalContext/HybridNotificationsContext.tsx
import { createContext, useState, useEffect, ReactNode } from 'react';
import useSWR from 'swr';
import { getFetcher, putFetcher } from 'src/api/globalFetcher';
import { useWebSocket } from 'src/hooks/useWebSocket';
import { useToast } from 'src/hooks/use-toast';

export const HybridNotificationsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const { toast } = useToast();
  const userId = localStorage.getItem('userId');

  // SWR for initial load and caching
  const { data, mutate } = useSWR(
    userId ? `/api/medical/notifications?userId=${userId}` : null,
    getFetcher,
    {
      refreshInterval: 60000, // Fallback polling every minute
      revalidateOnFocus: true,
    }
  );

  // WebSocket for real-time updates
  const { isConnected, subscribe } = useWebSocket({
    url: import.meta.env.VITE_WS_URL || 'ws://localhost:3001',
    enabled: !!userId,
    onMessage: (notification: Notification) => {
      // Update local state
      setNotifications(prev => [notification, ...prev]);
      
      // Update SWR cache
      mutate(
        (current: any) => ({
          data: [notification, ...(current?.data || [])],
        }),
        false // Don't revalidate, we already have the data
      );

      // Show toast
      toast({
        title: notification.title,
        description: notification.message,
      });
    },
  });

  useEffect(() => {
    if (data) {
      setNotifications(data.data || []);
    }
  }, [data]);

  // Subscribe to real-time events
  useEffect(() => {
    if (isConnected && userId) {
      subscribe(`notifications:${userId}`, (notification: Notification) => {
        setNotifications(prev => [notification, ...prev]);
        mutate();
        toast({
          title: notification.title,
          description: notification.message,
        });
      });
    }
  }, [isConnected, userId]);

  // ... rest of the implementation
};
```

---

## 🏥 Medical Project Examples

### Example 1: Emergency Alerts

```typescript
// Real-time emergency notifications
subscribe('medical:emergency', (alert: EmergencyAlert) => {
  toast({
    title: '🚨 EMERGENCY ALERT',
    description: `${alert.patientName} - ${alert.message}`,
    variant: 'destructive',
  });
  
  // Play sound
  playEmergencySound();
  
  // Show browser notification
  if (Notification.permission === 'granted') {
    new Notification('Emergency Alert', {
      body: alert.message,
      icon: '/icons/emergency.png',
      tag: 'emergency',
      requireInteraction: true,
    });
  }
});
```

### Example 2: Appointment Reminders

```typescript
// Real-time appointment reminders
subscribe('medical:appointment:reminder', (reminder: AppointmentReminder) => {
  toast({
    title: '📅 Appointment Reminder',
    description: `Appointment with ${reminder.patientName} in ${reminder.minutesUntil} minutes`,
    variant: 'default',
  });
});
```

### Example 3: Lab Results Ready

```typescript
// Real-time lab results
subscribe('medical:lab:result', (result: LabResult) => {
  toast({
    title: '🔬 Lab Results Ready',
    description: `Results for ${result.patientName} are available`,
    variant: 'default',
  });
  
  // Update patient records
  mutate(`/api/medical/patients/${result.patientId}/records`);
});
```

---

## 📱 Browser Notifications API

### Request Permission

```typescript
// Request notification permission
const requestNotificationPermission = async () => {
  if ('Notification' in window && Notification.permission === 'default') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
  return Notification.permission === 'granted';
};
```

### Show Browser Notification

```typescript
const showBrowserNotification = (notification: Notification) => {
  if (Notification.permission === 'granted') {
    new Notification(notification.title, {
      body: notification.message,
      icon: '/icons/medical-icon.png',
      badge: '/icons/badge.png',
      tag: notification.id.toString(),
      requireInteraction: notification.priority === 'critical',
      data: notification,
    });
  }
};
```

---

## 🎯 Recommendation for Medical Project

### Use Hybrid Approach:

1. **SWR** for:
   - Initial notification load
   - Caching
   - Fallback when WebSocket disconnects
   - Polling as backup (every 60 seconds)

2. **WebSocket** for:
   - Real-time emergency alerts
   - Instant appointment updates
   - Live patient status changes
   - Critical lab results

3. **Browser Notifications** for:
   - Critical alerts (even when tab is closed)
   - Emergency situations
   - Important reminders

---

## 📊 Comparison Table

| Feature | SWR Polling | WebSocket | Hybrid |
|---------|-------------|-----------|--------|
| **Real-Time** | ❌ (5-30s delay) | ✅ Instant | ✅ Instant |
| **Server Load** | ⚠️ High | ✅ Low | ✅ Low |
| **Battery Usage** | ⚠️ High | ✅ Low | ✅ Low |
| **Complexity** | ✅ Simple | ⚠️ Medium | ⚠️ Medium |
| **Offline Support** | ✅ Yes | ❌ No | ✅ Yes |
| **Cost** | ✅ Free | ⚠️ Infrastructure | ⚠️ Infrastructure |

---

## 🚀 Quick Start

1. **For Simple Needs**: Use SWR polling (Option 1)
2. **For Real-Time**: Use WebSockets (Option 2)
3. **For Production**: Use Hybrid (Option 3)

---

## 📚 Additional Resources

- **Socket.IO**: https://socket.io/
- **WebSocket API**: https://developer.mozilla.org/en-US/docs/Web/API/WebSocket
- **Browser Notifications**: https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API
- **SWR Documentation**: https://swr.vercel.app/

---

**For your medical project, I recommend the Hybrid Approach for the best user experience!** 🏥✨
