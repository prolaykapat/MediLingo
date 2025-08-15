const CACHE_NAME = 'linguamed-v1';
const OFFLINE_URL = '/offline.html';

// URLs to cache for offline functionality
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json',
  OFFLINE_URL
];

// Install event - cache resources
self.addEventListener('install', (event) => {
  console.log('Service Worker: Install event');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: Caching app shell');
        return cache.addAll(urlsToCache);
      })
      .then(() => {
        console.log('Service Worker: Skip waiting');
        return self.skipWaiting();
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activate event');
  
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Service Worker: Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      console.log('Service Worker: Claiming clients');
      return self.clients.claim();
    })
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;
  
  // Skip cross-origin requests
  if (!event.request.url.startsWith(self.location.origin)) return;
  
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        return response || fetch(event.request)
          .then((response) => {
            // Check if we received a valid response
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }
            
            // Clone the response for caching
            const responseToCache = response.clone();
            
            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(event.request, responseToCache);
              });
            
            return response;
          });
      })
      .catch(() => {
        // If both cache and network fail, return offline page for navigation requests
        if (event.request.destination === 'document') {
          return caches.match(OFFLINE_URL);
        }
      })
  );
});

// Background sync for medication reminders
self.addEventListener('sync', (event) => {
  console.log('Service Worker: Background sync event', event.tag);
  
  if (event.tag === 'medication-reminder') {
    event.waitUntil(
      checkMedicationReminders()
    );
  }
});

// Push notification event
self.addEventListener('push', (event) => {
  console.log('Service Worker: Push event received');
  
  if (!event.data) {
    console.log('Push event but no data');
    return;
  }
  
  const data = event.data.json();
  const options = {
    body: data.body,
    icon: data.icon || '/icon-192x192.png',
    badge: '/icon-192x192.png',
    vibrate: [100, 50, 100],
    data: data.data,
    requireInteraction: true,
    actions: [
      {
        action: 'take',
        title: 'Take Now',
        icon: '/icon-check.png'
      },
      {
        action: 'snooze',
        title: 'Snooze 15min',
        icon: '/icon-snooze.png'
      }
    ]
  };
  
  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// Notification click event
self.addEventListener('notificationclick', (event) => {
  console.log('Service Worker: Notification click event', event);
  
  event.notification.close();
  
  const data = event.notification.data;
  const action = event.action;
  
  if (data && data.type === 'medication') {
    if (action === 'take') {
      // Log medication as taken
      event.waitUntil(
        logMedicationTaken(data.medicationId)
      );
    } else if (action === 'snooze') {
      // Snooze for 15 minutes
      event.waitUntil(
        snoozeMedication(data.medicationId, 15)
      );
    } else {
      // Default action - open app
      event.waitUntil(
        clients.openWindow('/medications')
      );
    }
  } else {
    // Open the app
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// Helper functions
async function checkMedicationReminders() {
  try {
    // This would typically fetch from your API
    const response = await fetch('/api/medication-reminders');
    const reminders = await response.json();
    
    reminders.forEach(reminder => {
      // Schedule notification
      setTimeout(() => {
        self.registration.showNotification('Medication Reminder', {
          body: `Time to take ${reminder.name} ${reminder.dosage}`,
          icon: '/icon-pill.png',
          data: {
            type: 'medication',
            medicationId: reminder.id
          }
        });
      }, reminder.timeUntilDue);
    });
  } catch (error) {
    console.error('Failed to check medication reminders:', error);
  }
}

async function logMedicationTaken(medicationId) {
  try {
    await fetch('/api/medication-logs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        medicationId,
        scheduledTime: new Date().toISOString(),
        takenTime: new Date().toISOString(),
        status: 'taken',
        notes: 'Logged via notification'
      })
    });
    
    // Show success notification
    self.registration.showNotification('Medication Logged', {
      body: 'Successfully logged medication as taken',
      icon: '/icon-check.png',
      tag: 'medication-logged'
    });
  } catch (error) {
    console.error('Failed to log medication:', error);
  }
}

async function snoozeMedication(medicationId, minutes) {
  try {
    // Schedule new reminder
    setTimeout(() => {
      self.registration.showNotification('Medication Reminder (Snoozed)', {
        body: 'Time to take your medication (snoozed reminder)',
        icon: '/icon-pill.png',
        data: {
          type: 'medication',
          medicationId: medicationId
        }
      });
    }, minutes * 60 * 1000);
    
    // Show snooze confirmation
    self.registration.showNotification('Reminder Snoozed', {
      body: `Reminder snoozed for ${minutes} minutes`,
      icon: '/icon-snooze.png',
      tag: 'medication-snoozed'
    });
  } catch (error) {
    console.error('Failed to snooze medication:', error);
  }
}

// Periodic background sync for medication checks
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'medication-check') {
    event.waitUntil(checkMedicationReminders());
  }
});
