import { fireEvent, render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import api from '@/lib/axiosClient';
import CallsPage from '../CallsPage';

jest.mock('@/lib/axiosClient', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    delete: jest.fn(),
  },
}));

jest.mock('@/hooks/useCallLifecycle', () => ({
  useCallLifecycle: () => ({
    initiateCall: jest.fn(),
    invitationStatuses: {},
  }),
}));

jest.mock('@/components/calls/CallHistoryList', () => ({
  __esModule: true,
  default: () => <div>Call history</div>,
}));

jest.mock('@/components/ui/Modal', () => ({
  __esModule: true,
  default: ({ open, children }) => (open ? <div>{children}</div> : null),
}));

jest.mock('react-hot-toast', () => ({
  __esModule: true,
  default: {
    error: jest.fn(),
    success: jest.fn(),
  },
}));

jest.mock('lucide-react', () => ({
  Video: () => null,
  Plus: () => null,
  Users: () => null,
  Clock: () => null,
  History: () => null,
  Search: () => null,
  X: () => null,
  Check: () => null,
  AlertCircle: () => null,
}));

const WORKSPACE_ID = 'ws-1';

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter
        initialEntries={[`/w/${WORKSPACE_ID}/calls`]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/w/:workspaceId/calls" element={<CallsPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('CallsPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('shows a retryable error state instead of an empty room list when the request fails', async () => {
    api.get.mockRejectedValue(new Error('Request failed with status code 404'));

    renderPage();

    expect(await screen.findByText('Failed to load call rooms')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByText('No call rooms yet')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));

    await screen.findByText('Failed to load call rooms');
    expect(api.get.mock.calls.filter(([url]) => url.startsWith('/api/chat/rooms/')).length).toBeGreaterThanOrEqual(2);
  });

  test('keeps the empty state for a successful empty response', async () => {
    api.get.mockResolvedValue({ data: [] });

    renderPage();

    expect(await screen.findByText('No call rooms yet')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  test('shows a retryable error instead of "No users found" when invitee search fails', async () => {
    api.get.mockImplementation((url) => {
      if (url.startsWith('/api/chat/rooms/')) return Promise.resolve({ data: [] });
      if (url.startsWith('/api/chat/users/search/')) {
        return Promise.reject({ response: { data: { detail: 'Search unavailable.' } } });
      }
      return Promise.reject(new Error(`Unexpected request: ${url}`));
    });

    renderPage();
    await screen.findByText('No call rooms yet');

    fireEvent.click(screen.getByRole('button', { name: /New Room/i }));
    fireEvent.change(screen.getByLabelText('Search users'), {
      target: { value: 'alice' },
    });

    expect(await screen.findByText('Search unavailable.')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByText('No users found')).not.toBeInTheDocument();

    api.get.mockImplementation((url) => {
      if (url.startsWith('/api/chat/rooms/')) return Promise.resolve({ data: [] });
      if (url.startsWith('/api/chat/users/search/')) {
        return Promise.resolve({
          data: { results: [{ id: 'u-1', username: 'alice', full_name: 'Alice' }] },
        });
      }
      return Promise.reject(new Error(`Unexpected request: ${url}`));
    });
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));

    expect(await screen.findByText('Alice')).toBeInTheDocument();
    expect(screen.queryByText('Search unavailable.')).not.toBeInTheDocument();
  });
});
