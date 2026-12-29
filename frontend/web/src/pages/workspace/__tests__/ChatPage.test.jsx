import { fireEvent, render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import api from '@/lib/axiosClient';
import { useChatStore } from '@/stores/chatStore';
import { useWorkspaceStore } from '@/stores/workspaceStore';
import ChatPage from '../ChatPage';

jest.mock('@/lib/axiosClient', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    delete: jest.fn(),
  },
}));

jest.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({ user: { id: 'user-1', full_name: 'Test User' } }),
}));

jest.mock('@/hooks/useWebSocket', () => ({
  useWebSocket: () => ({ send: jest.fn(), isConnected: false }),
}));

jest.mock('@/lib/wsUrls', () => ({
  chatChannelWsPath: (channelId) => `/ws/chat/${channelId}/`,
  resolveRuntimeWsUrl: (path) => `ws://example.test${path}`,
}));

jest.mock('@/components/chat/MessageList', () => ({
  __esModule: true,
  default: ({ messages }) => (
    <div data-testid="message-list">
      {messages.length === 0 ? 'No messages yet' : messages.map((m) => m.content).join(',')}
    </div>
  ),
}));

jest.mock('@/components/chat/MessageInput', () => ({
  __esModule: true,
  default: () => <div data-testid="message-input" />,
}));

jest.mock('react-hot-toast', () => ({
  __esModule: true,
  default: {
    error: jest.fn(),
    success: jest.fn(),
  },
}));

jest.mock('lucide-react', () => ({
  Hash: () => null,
  Plus: () => null,
  Search: () => null,
  Lock: () => null,
  AlertCircle: () => null,
}));

const WORKSPACE_ID = 'ws-1';
const CHANNEL_ID = 'ch-1';

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter
        initialEntries={[`/w/${WORKSPACE_ID}/chat/${CHANNEL_ID}`]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/w/:workspaceId/chat/:channelId" element={<ChatPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('ChatPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useWorkspaceStore.setState({
      channels: [{ id: CHANNEL_ID, name: 'general' }],
    });
    useChatStore.setState({ messages: {}, typingUsers: {} });
  });

  test('shows a retryable error state instead of an empty conversation when history fails', async () => {
    api.get.mockRejectedValue(new Error('Request failed with status code 404'));

    renderPage();

    expect(await screen.findByText('Failed to load messages')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByTestId('message-list')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'general' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));

    await screen.findByText('Failed to load messages');
    expect(api.get.mock.calls.filter(([url]) => url.includes('/messages/')).length).toBeGreaterThanOrEqual(2);
  });

  test('renders the empty conversation only for a successful empty response', async () => {
    api.get.mockImplementation((url) => {
      if (url.includes('/messages/')) return Promise.resolve({ data: [] });
      return Promise.resolve({ data: { name: 'general' } });
    });

    renderPage();

    expect(await screen.findByTestId('message-list')).toHaveTextContent('No messages yet');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
