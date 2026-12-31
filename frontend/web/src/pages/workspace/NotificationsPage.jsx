import { useQuery, useMutation } from '@tanstack/react-query';
import { AlertCircle, CheckCheck } from 'lucide-react';
import api from '@/lib/axiosClient';
import { getApiErrorMessage } from '@/lib/apiError';
import { useNotificationStore } from '@/stores/notificationStore';
import NotificationItem from '@/components/notifications/NotificationItem';
import Button from '@/components/ui/Button';
import Skeleton from '@/components/ui/Skeleton';
import toast from 'react-hot-toast';

export default function NotificationsPage() {
  const { notifications, setNotifications, markRead, markAllRead } = useNotificationStore();

  const {
    isLoading,
    isError: notificationsError,
    error: notificationsQueryError,
    refetch: refetchNotifications,
  } = useQuery({
    queryKey: ['notifications'],
    queryFn: async () => {
      const { data } = await api.get('/api/notifications/?limit=50');
      setNotifications(data.results || data);
      return data;
    },
  });

  const readMutation = useMutation({
    mutationFn: (id) => api.post(`/api/notifications/${id}/read/`),
    onSuccess: (_, id) => markRead(id),
    onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to mark notification as read')),
  });

  const readAllMutation = useMutation({
    mutationFn: () => api.post('/api/notifications/mark-all-read/'),
    onSuccess: () => markAllRead(),
    onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to mark all notifications as read')),
  });

  return (
    <div className="max-w-2xl mx-auto p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-h1">Notifications</h1>
        <Button variant="ghost" size="sm" onClick={() => readAllMutation.mutate()} disabled={readAllMutation.isPending}>
          <CheckCheck size={16} className="mr-1.5" /> Mark all read
        </Button>
      </div>

      <div className="bg-bg-elevated rounded-xl border border-[var(--color-border)] divide-y divide-[var(--color-border)] overflow-hidden">
        {isLoading ? (
          [1, 2, 3, 4].map((i) => (
            <div key={i} className="flex gap-3 p-4">
              <Skeleton className="w-9 h-9 rounded-full shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
          ))
        ) : notificationsError ? (
          <div className="py-16 px-6 text-center text-[var(--color-text-hint)]" role="alert">
            <AlertCircle size={36} className="mx-auto mb-3 text-danger opacity-70" />
            <p className="font-medium text-[var(--color-text-heading)]">Failed to load notifications</p>
            <p className="text-sm mt-1">
              {getApiErrorMessage(notificationsQueryError, 'Please try again.')}
            </p>
            <Button variant="outline" size="sm" className="mt-4" onClick={() => refetchNotifications()}>
              Retry
            </Button>
          </div>
        ) : notifications.length === 0 ? (
          <div className="py-16 text-center text-[var(--color-text-hint)]">
            <p className="text-3xl mb-3">🔔</p>
            <p>No notifications yet</p>
          </div>
        ) : (
          notifications.map((n) => (
            <NotificationItem
              key={n.id}
              notification={n}
              onRead={(id) => !n.is_read && readMutation.mutate(id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
