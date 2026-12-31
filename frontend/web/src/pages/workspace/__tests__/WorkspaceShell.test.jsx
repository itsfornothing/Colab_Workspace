import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import api from '@/lib/axiosClient';
import { useAuth } from '@/hooks/useAuth';
import { useWebSocket } from '@/hooks/useWebSocket';
import WorkspaceShell from '../WorkspaceShell';

jest.mock('@/lib/runtimeEnv', () => ({
  getRuntimeEnv: () => ({ VITE_WS_URL: 'https://gateway.example.test' }),
}));

jest.mock('@/lib/axiosClient', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
  },
}));

jest.mock('@/hooks/useAuth', () => ({
  useAuth: jest.fn(),
}));

jest.mock('@/hooks/useWebSocket', () => ({
  useWebSocket: jest.fn(() => ({ send: jest.fn() })),
}));

jest.mock('@/hooks/useCallLifecycle', () => ({
  useCallLifecycle: () => ({
    acceptCall: jest.fn(),
    declineCall: jest.fn(),
    handleCallInvite: jest.fn(),
    handleCallAccept: jest.fn(),
    handleCallDecline: jest.fn(),
    handleCallEnd: jest.fn(),
  }),
}));

jest.mock('@/stores/callStore', () => ({
  useCallStore: () => ({ callState: 'idle', incomingCall: null }),
}));

jest.mock('@/stores/workspaceStore', () => ({
  useWorkspaceStore: () => ({
    setWorkspaces: jest.fn(),
    setCurrentWorkspace: jest.fn(),
    setChannels: jest.fn(),
  }),
}));

jest.mock('@/stores/uiStore', () => ({
  useUiStore: () => ({
    sidebarOpen: false,
    setSidebarOpen: jest.fn(),
    notifPanelOpen: false,
  }),
}));

jest.mock('@/stores/notificationStore', () => ({
  useNotificationStore: () => ({
    prependNotification: jest.fn(),
    setUnreadCount: jest.fn(),
    incrementUnread: jest.fn(),
  }),
}));

jest.mock('@/components/layout/Sidebar', () => () => null);
jest.mock('@/components/layout/BottomTabBar', () => () => null);
jest.mock('@/components/notifications/NotificationPanel', () => () => null);
jest.mock('@/components/calls/CallNotification', () => () => null);

jest.mock('react-router-dom', () => ({
  Outlet: () => null,
  useParams: () => ({ workspaceId: 'ws-1' }),
  useNavigate: () => jest.fn(),
}));

jest.mock('lucide-react', () => ({
  Menu: () => null,
  WifiOff: () => null,
}));

jest.mock('framer-motion', () => {
  const MotionDiv = ({ children, initial, animate, exit, transition, ...props }) => (
    <div {...props}>{children}</div>
  );
  return {
    motion: { div: MotionDiv },
    AnimatePresence: ({ children }) => <>{children}</>,
  };
});

function renderShell() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <WorkspaceShell />
    </QueryClientProvider>,
  );
}

describe('WorkspaceShell WebSockets', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({
      user: { id: 'user-uuid', full_name: 'Test User' },
    });
    api.get.mockResolvedValue({ data: [] });
  });

  test('connects notifications using the required user-id route segment', async () => {
    renderShell();

    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toBeInTheDocument();

    await waitFor(() => {
      const urls = useWebSocket.mock.calls.map(([options]) => options.url);
      expect(urls).toContain(
        'wss://gateway.example.test/ws/notifications/user-uuid/',
      );
      expect(urls).toContain('wss://gateway.example.test/ws/calls/');
    });

    const notificationCall = useWebSocket.mock.calls
      .map(([options]) => options)
      .find((options) => options.url.includes('/ws/notifications/'));
    expect(notificationCall.enabled).toBe(true);
    expect(notificationCall.url).not.toContain('localhost:8000');
  });

  test('does not attempt the notification socket before a user id is available', async () => {
    useAuth.mockReturnValue({ user: null });
    renderShell();

    await waitFor(() => {
      expect(useWebSocket).toHaveBeenCalled();
    });

    const notificationCall = useWebSocket.mock.calls
      .map(([options]) => options)
      .find((options) => options.enabled === false);
    expect(notificationCall).toEqual(
      expect.objectContaining({ url: '', enabled: false }),
    );
  });
});
