import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import api from '@/lib/axiosClient';
import { useNotificationStore } from '@/stores/notificationStore';
import NotificationPanel from '../NotificationPanel';

jest.mock('@/lib/axiosClient', () => ({
  __esModule: true,
  default: {
    post: jest.fn(),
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

jest.mock('@/stores/uiStore', () => ({
  useUiStore: () => ({ toggleNotifPanel: jest.fn() }),
}));

jest.mock('lucide-react', () => ({
  X: () => null,
  CheckCheck: () => null,
}));

jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, initial, animate, exit, transition, ...props }) => (
      <div {...props}>{children}</div>
    ),
  },
}));

describe('NotificationPanel', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    api.post.mockResolvedValue({ data: { message: 'OK' } });
    useNotificationStore.setState({
      notifications: [
        {
          id: 'n-1',
          type: 'mention',
          title: 'Pending notification',
          is_read: false,
          created_at: '2026-01-01T00:00:00Z',
        },
      ],
      unreadCount: 1,
    });
  });

  test('marks all notifications read through mark-all-read', async () => {
    const queryClient = new QueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <NotificationPanel />
      </QueryClientProvider>,
    );

    expect(screen.getByRole('button', { name: 'Close notifications' })).toBeInTheDocument();
    fireEvent.click(screen.getByTitle('Mark all as read'));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/api/notifications/mark-all-read/');
    });
    expect(useNotificationStore.getState().unreadCount).toBe(0);
    expect(useNotificationStore.getState().notifications[0].is_read).toBe(true);
  });
});
