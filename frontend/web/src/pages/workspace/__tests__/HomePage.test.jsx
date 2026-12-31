import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import api from '@/lib/axiosClient';
import { useWorkspaceStore } from '@/stores/workspaceStore';
import HomePage, { normalizeActivityResponse } from '../HomePage';

jest.mock('@/lib/axiosClient', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
  },
}));

jest.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({
    user: {
      full_name: 'Test User',
      email: 'test@example.com',
    },
  }),
}));

jest.mock('lucide-react', () => ({
  Plus: () => null,
  Hash: () => null,
  Video: () => null,
  UserPlus: () => null,
  FileText: () => null,
  AlertCircle: () => null,
}));

const WORKSPACE_ID = 'workspace-123';

const activityRecord = {
  id: 'activity-1',
  type: 'message',
  body: 'Direct array activity',
  created_at: '2026-12-28T12:00:00Z',
};

const renderHomePage = (
  notificationsResponse,
  {
    rejectNotifications = false,
    pendingNotifications = false,
    rejectWorkspace = false,
  } = {},
) => {
  api.get.mockImplementation((url) => {
    if (url.startsWith('/api/notifications/')) {
      if (pendingNotifications) return new Promise(() => {});
      return rejectNotifications
        ? Promise.reject(new Error('notifications unavailable'))
        : Promise.resolve({ data: notificationsResponse });
    }
    if (url === `/api/workspaces/${WORKSPACE_ID}/`) {
      return rejectWorkspace
        ? Promise.reject({ response: { data: { detail: 'Workspace unavailable.' } } })
        : Promise.resolve({ data: { member_count: 2, document_count: 1 } });
    }
    return Promise.reject(new Error(`Unexpected request: ${url}`));
  });

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter
        initialEntries={[`/w/${WORKSPACE_ID}/home`]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/w/:workspaceId/home" element={<HomePage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
};

describe('normalizeActivityResponse', () => {
  test.each([
    ['null', null],
    ['undefined', undefined],
    ['an object without results', {}],
    ['an object with non-array results', { results: 'invalid' }],
    ['a primitive value', 'invalid'],
  ])('returns an empty array for %s', (_label, payload) => {
    expect(normalizeActivityResponse(payload)).toEqual([]);
  });
});

describe('HomePage recent activity', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
    useWorkspaceStore.setState({ channels: [], workspaces: [], currentWorkspaceId: null });
  });

  test('renders activity from a direct array response', async () => {
    renderHomePage([activityRecord]);

    expect(await screen.findByText('Direct array activity')).toBeInTheDocument();
    expect(screen.getByText('Recent activity')).toBeInTheDocument();
    expect(screen.queryByText('No recent activity')).not.toBeInTheDocument();
  });

  test('renders the empty state for a paginated response with no results', async () => {
    renderHomePage({ total: 0, unread_count: 0, results: [] });

    expect(await screen.findByText('No recent activity')).toBeInTheDocument();
    expect(screen.getByText('Recent activity')).toBeInTheDocument();
  });

  test('renders activity records from a paginated results response', async () => {
    renderHomePage({
      total: 2,
      unread_count: 2,
      results: [
        { id: 'activity-1', type: 'message', body: 'Paginated message activity', created_at: '2026-12-28T12:00:00Z' },
        { id: 'activity-2', type: 'document', title: 'Paginated document activity', created_at: '2026-12-28T12:05:00Z' },
      ],
    });

    expect(await screen.findByText('Paginated message activity')).toBeInTheDocument();
    expect(screen.getByText('Paginated document activity')).toBeInTheDocument();
    expect(screen.queryByText('No recent activity')).not.toBeInTheDocument();
  });

  test.each([
    ['a null response', null],
    ['an undefined response', undefined],
    ['a response with missing results', { total: 0, unread_count: 0 }],
    ['a response with null results', { total: 3, unread_count: 1, results: null }],
  ])('renders the empty state without crashing for %s', async (_label, payload) => {
    renderHomePage(payload);

    expect(await screen.findByText('No recent activity')).toBeInTheDocument();
    expect(screen.getByText('Recent activity')).toBeInTheDocument();
  });

  test.each([
    ['a string response', 'unexpected'],
    ['a numeric response', 42],
    ['an object with non-array results', { results: 'unexpected' }],
    ['an object with unrelated keys', { data: [] }],
  ])('renders the empty state without crashing for %s', async (_label, payload) => {
    renderHomePage(payload);

    expect(await screen.findByText('No recent activity')).toBeInTheDocument();
    expect(screen.getByText('Recent activity')).toBeInTheDocument();
  });

  test('shows loading skeletons while the notifications request is pending', async () => {
    const { container } = renderHomePage(undefined, { pendingNotifications: true });

    expect(screen.getByText('Recent activity')).toBeInTheDocument();
    await waitFor(() => {
      expect(container.querySelectorAll('.animate-pulse')).toHaveLength(9);
    });
  });

  test('shows a retryable error state instead of the empty state when the notifications request fails', async () => {
    renderHomePage(undefined, { rejectNotifications: true });

    expect(await screen.findByText('Failed to load recent activity')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByText('No recent activity')).not.toBeInTheDocument();

    api.get.mockImplementation((url) => {
      if (url.startsWith('/api/notifications/')) {
        return Promise.resolve({ data: { results: [activityRecord] } });
      }
      if (url === `/api/workspaces/${WORKSPACE_ID}/`) {
        return Promise.resolve({ data: { member_count: 2, document_count: 1 } });
      }
      return Promise.reject(new Error(`Unexpected request: ${url}`));
    });
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));

    expect(await screen.findByText('Direct array activity')).toBeInTheDocument();
    expect(screen.queryByText('Failed to load recent activity')).not.toBeInTheDocument();
  });

  test('shows a retryable error state for workspace details when the request fails', async () => {
    renderHomePage(
      { total: 0, unread_count: 0, results: [] },
      { rejectWorkspace: true },
    );

    expect(await screen.findByText('Failed to load workspace details')).toBeInTheDocument();
    expect(screen.getByText('Workspace unavailable.')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('No recent activity')).toBeInTheDocument();

    api.get.mockImplementation((url) => {
      if (url.startsWith('/api/notifications/')) {
        return Promise.resolve({ data: { total: 0, unread_count: 0, results: [] } });
      }
      if (url === `/api/workspaces/${WORKSPACE_ID}/`) {
        return Promise.resolve({ data: { member_count: 2, document_count: 1 } });
      }
      return Promise.reject(new Error(`Unexpected request: ${url}`));
    });
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));

    expect(await screen.findByText('Members')).toBeInTheDocument();
    expect(screen.queryByText('Failed to load workspace details')).not.toBeInTheDocument();
  });
});
