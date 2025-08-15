export interface NotificationOptions {
  title: string;
  body: string;
  icon?: string;
  badge?: string;
  tag?: string;
  data?: any;
  requireInteraction?: boolean;
}

class NotificationService {
  private swRegistration: ServiceWorkerRegistration | null = null;

  async initialize(): Promise<boolean> {
    if (!('serviceWorker' in navigator) || !('Notification' in window)) {
      console.warn('Notifications not supported');
      return false;
    }

    try {
      // Register service worker
      this.swRegistration = await navigator.serviceWorker.register('/sw.js');
      console.log('Service Worker registered');

      // Request notification permission
      const permission = await this.requestPermission();
      return permission === 'granted';
    } catch (error) {
      console.error('Failed to initialize notifications:', error);
      return false;
    }
  }

  async requestPermission(): Promise<NotificationPermission> {
    if (!('Notification' in window)) {
      return 'denied';
    }

    if (Notification.permission === 'granted') {
      return 'granted';
    }

    if (Notification.permission === 'denied') {
      return 'denied';
    }

    const permission = await Notification.requestPermission();
    return permission;
  }

  async showNotification(options: NotificationOptions): Promise<void> {
    const permission = await this.requestPermission();
    
    if (permission !== 'granted') {
      console.warn('Notification permission denied');
      return;
    }

    if (this.swRegistration) {
      // Use service worker for better reliability
      await this.swRegistration.showNotification(options.title, {
        body: options.body,
        icon: options.icon || '/icon-192x192.png',
        badge: options.badge || '/icon-192x192.png',
        tag: options.tag,
        data: options.data,
        requireInteraction: options.requireInteraction || false,
        actions: [
          {
            action: 'take',
            title: 'Take Now',
            icon: '/icon-check.png'
          },
          {
            action: 'snooze',
            title: 'Snooze',
            icon: '/icon-snooze.png'
          }
        ]
      });
    } else {
      // Fallback to regular notification
      new Notification(options.title, {
        body: options.body,
        icon: options.icon || '/icon-192x192.png',
        tag: options.tag,
        data: options.data,
        requireInteraction: options.requireInteraction || false,
      });
    }
  }

  async scheduleMedicationReminder(
    medicationName: string,
    dosage: string,
    time: string,
    medicationId: string
  ): Promise<void> {
    await this.showNotification({
      title: 'Medication Reminder',
      body: `Time to take ${medicationName} ${dosage}`,
      icon: '/icon-pill.png',
      tag: `medication-${medicationId}`,
      data: {
        type: 'medication',
        medicationId,
        scheduledTime: time
      },
      requireInteraction: true
    });
  }

  async showLearningReminder(): Promise<void> {
    await this.showNotification({
      title: 'Learning Reminder',
      body: 'Time for your daily Spanish practice!',
      icon: '/icon-book.png',
      tag: 'learning-reminder',
      data: {
        type: 'learning'
      }
    });
  }

  async showStreakReminder(streak: number): Promise<void> {
    await this.showNotification({
      title: 'Keep Your Streak!',
      body: `You're on a ${streak}-day streak. Don't break it now!`,
      icon: '/icon-fire.png',
      tag: 'streak-reminder',
      data: {
        type: 'streak',
        days: streak
      }
    });
  }

  async cancelNotification(tag: string): Promise<void> {
    if (this.swRegistration) {
      const notifications = await this.swRegistration.getNotifications({ tag });
      notifications.forEach(notification => notification.close());
    }
  }

  isSupported(): boolean {
    return 'serviceWorker' in navigator && 'Notification' in window;
  }

  getPermissionStatus(): NotificationPermission {
    return Notification.permission;
  }
}

export const notificationService = new NotificationService();

// Auto-initialize when module loads
if (typeof window !== 'undefined') {
  notificationService.initialize().catch(console.error);
}
