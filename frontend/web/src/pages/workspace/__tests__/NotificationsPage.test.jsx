import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '@/lib/axiosClient';
import { useNotificationStore } from '@/stores/notificationStore';
import NotificationsPage from '../NotificationsPage';

jest.mock('@/lib/axiosClient', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
  },
}));

jest.mock('react-hot-toast', () => ({
  __esModule: true,
  default: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

jest.mock('@/components/notifications/NotificationItem', () => {
  return function MockNotificationItem({ notification, onRead }) {
    return (
      <button type="button" onClick={() => onRead(notification.id)}>
        {notification.title}
      </button>
    );
  };
});

jest.mock('lucide-react', () => ({
  AlertCircle: () => null,
  CheckCheck: () => null,
}));

const notifications = [
  {
    id: 'n-1',
    type: 'mention',
    title: 'Unread notification',
    body: 'Body',
    is_read: false,
    created_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'n-2',
    type: 'message',
    title: 'Read notification',
    body: 'Body',
    is_read: true,
    created_at: '2026-01-01T00:00:00Z',
  },
];

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <NotificationsPage />
    </QueryClientProvider>,
  );
}

describe('NotificationsPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useNotificationStore.setState({ notifications: [], unreadCount: 0 });
    api.get.mockResolvedValue({
      data: { total: 2, unread_count: 1, results: notifications },
    });
    api.post.mockResolvedValue({ data: { message: 'OK' } });
  });

  test('loads paginated notification results and marks all read via mark-all-read', async () => {
    renderPage();

    expect(await screen.findByText('Unread notification')).toBeInTheDocument();
    expect(screen.getByText('Read notification')).toBeInTheDocument();
    expect(useNotificationStore.getState().notifications).toHaveLength(2);

    fireEvent.click(screen.getByRole('button', { name: /Mark all read/i }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/api/notifications/mark-all-read/');
    });

    await waitFor(() => {
      expect(
        useNotificationStore.getState().notifications.every((n) => n.is_read),
      ).toBe(true);
    });
  });

  test('marks an individual notification read using the notification-specific route', async () => {
    renderPage();
    await screen.findByText('Unread notification');

    fireEvent.click(screen.getByRole('button', { name: 'Unread notification' }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/api/notifications/n-1/read/');
    });
  });

  test('shows a retryable error state instead of the empty state when loading fails', async () => {
    api.get.mockRejectedValueOnce({
      response: { data: { detail: 'Notifications unavailable.' } },
    });
    renderPage();

    expect(await screen.findByText('Failed to load notifications')).toBeInTheDocument();
    expect(screen.getByText('Notifications unavailable.')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByText('No notifications yet')).not.toBeInTheDocument();

    api.get.mockResolvedValueOnce({
      data: { total: 1, unread_count: 1, results: [notifications[0]] },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));

    expect(await screen.findByText('Unread notification')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  test('reports API errors when marking one or all notifications read', async () => {
    api.post
      .mockRejectedValueOnce({ response: { data: { detail: 'Read failed.' } } })
      .mockRejectedValueOnce({ response: { data: { detail: 'Mark all failed.' } } });
    renderPage();
    await screen.findByText('Unread notification');

    fireEvent.click(screen.getByRole('button', { name: 'Unread notification' }));
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Read failed.');
    });

    fireEvent.click(screen.getByRole('button', { name: /Mark all read/i }));
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Mark all failed.');
    });
  });
});
