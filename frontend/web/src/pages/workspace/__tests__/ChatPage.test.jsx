import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import toast from 'react-hot-toast';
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
  resolveRuntimeWsUrl: (path) => `wss://example.test${path}`,
}));

jest.mock('@/components/chat/MessageList', () => ({
  __esModule: true,
  default: ({ messages, onDelete }) => (
    <div data-testid="message-list">
      {messages.length === 0 ? 'No messages yet' : messages.map((m) => (
        <div key={m.id}>
          <span>{m.content}</span>
          <button type="button" onClick={() => onDelete(m.id)}>Delete {m.content}</button>
        </div>
      ))}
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
    expect(screen.getAllByRole('alert').length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByTestId('message-list')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'general' })).toBeInTheDocument();

    const messagesAlert = screen.getByText('Failed to load messages').closest('[role="alert"]');
    fireEvent.click(within(messagesAlert).getByRole('button', { name: 'Retry' }));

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

  test('shows a visible retryable alert instead of silently ignoring channel-detail failures', async () => {
    api.get.mockImplementation((url) => {
      if (url.includes('/messages/')) return Promise.resolve({ data: [] });
      return Promise.reject({ response: { data: { detail: 'Channel details unavailable.' } } });
    });

    renderPage();

    expect(await screen.findByText(/Failed to load channel details: Channel details unavailable\./)).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByTestId('message-list')).toHaveTextContent('No messages yet');

    api.get.mockImplementation((url) => {
      if (url.includes('/messages/')) return Promise.resolve({ data: [] });
      return Promise.resolve({ data: { name: 'general' } });
    });
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));

    await waitFor(() => {
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
  });

  test('surfaces the API error message when message deletion fails', async () => {
    api.get.mockImplementation((url) => {
      if (url.includes('/messages/')) {
        return Promise.resolve({ data: [{ id: 'm-1', content: 'Hello' }] });
      }
      return Promise.resolve({ data: { name: 'general' } });
    });
    api.delete.mockRejectedValueOnce({
      response: { data: { detail: 'Delete is not supported.' } },
    });

    renderPage();
    await screen.findByText('Hello');

    fireEvent.click(screen.getByRole('button', { name: 'Delete Hello' }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Delete is not supported.');
    });
  });
});
