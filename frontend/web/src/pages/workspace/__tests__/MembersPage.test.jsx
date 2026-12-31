import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '@/lib/axiosClient';
import MembersPage from '../MembersPage';

jest.mock('@/lib/axiosClient', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    patch: jest.fn(),
    delete: jest.fn(),
  },
}));

jest.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({
    user: {
      id: 'user-uuid',
      full_name: 'Current User',
      email: 'owner@example.com',
    },
  }),
}));

jest.mock('react-hot-toast', () => ({
  __esModule: true,
  default: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

jest.mock('lucide-react', () => ({
  AlertCircle: () => null,
  UserPlus: () => null,
  MoreHorizontal: () => null,
  Shield: () => null,
  UserX: () => null,
  X: () => null,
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

const WORKSPACE_ID = 'ws-1';

const members = [
  {
    id: 'membership-owner',
    user_id: 'user-uuid',
    email: 'owner@example.com',
    username: 'user-uuid',
    role: 'owner',
    joined_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'membership-target',
    user_id: 'target-uuid',
    email: 'target@example.com',
    username: 'target-uuid',
    role: 'member',
    joined_at: '2026-01-02T00:00:00Z',
  },
];

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter
        initialEntries={[`/w/${WORKSPACE_ID}/members`]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/w/:workspaceId/members" element={<MembersPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('MembersPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    api.get.mockResolvedValue({ data: members });
    api.post.mockResolvedValue({ data: { message: 'Invitation sent.' } });
    api.patch.mockResolvedValue({ data: { message: 'Role updated.' } });
    api.delete.mockResolvedValue({ data: { message: 'Membership removed.' } });
  });

  test('renders flat workspace membership records without assuming nested user objects', async () => {
    renderPage();

    expect(await screen.findByText('target@example.com')).toBeInTheDocument();
    expect(screen.getByText('owner@example.com')).toBeInTheDocument();
    expect(screen.getByText('2 members')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Invite' })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Actions for target@example.com' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Actions for owner@example.com' }),
    ).not.toBeInTheDocument();
  });

  test('shows the authenticated profile identity for the current member instead of placeholder remote fields', async () => {
    api.get.mockResolvedValue({
      data: [
        {
          id: 'membership-self',
          user_id: 'user-uuid',
          email: 'user-uuid@remote',
          username: 'user-uuid',
          role: 'owner',
          joined_at: '2026-01-01T00:00:00Z',
        },
      ],
    });

    renderPage();

    expect(await screen.findByText('Current User')).toBeInTheDocument();
    expect(screen.getByText('owner@example.com')).toBeInTheDocument();
    expect(screen.queryByText('user-uuid@remote')).not.toBeInTheDocument();
    expect(screen.queryByText('user-uuid')).not.toBeInTheDocument();
  });

  test('shows a retryable error state instead of an empty member list when loading fails', async () => {
    api.get.mockRejectedValueOnce({
      response: { data: { detail: 'Members unavailable.' } },
    });
    renderPage();

    expect(await screen.findByText('Failed to load members')).toBeInTheDocument();
    expect(screen.getByText('Members unavailable.')).toBeInTheDocument();
    expect(screen.getByText('Unable to load members')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByText('0 members')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));

    expect(await screen.findByText('target@example.com')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  test('sends invitations through POST /api/invitations/ with workspace context', async () => {
    renderPage();
    await screen.findByText('target@example.com');

    fireEvent.click(screen.getByRole('button', { name: 'Invite' }));
    fireEvent.change(screen.getByPlaceholderText('colleague@example.com'), {
      target: { value: 'new@example.com' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Send Invite' }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/api/invitations/', {
        email: 'new@example.com',
        role: 'member',
        workspace_id: WORKSPACE_ID,
      });
    });
    expect(toast.success).toHaveBeenCalledWith('Invitation sent');
  });

  test('updates roles and removes members through /api/memberships/:id/', async () => {
    renderPage();
    await screen.findByText('target@example.com');

    fireEvent.click(
      screen.getByRole('button', { name: 'Actions for target@example.com' }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Make admin' }));

    await waitFor(() => {
      expect(api.patch).toHaveBeenCalledWith('/api/memberships/membership-target/', {
        role: 'admin',
      });
    });

    fireEvent.click(
      screen.getByRole('button', { name: 'Actions for target@example.com' }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Remove from workspace' }));

    await waitFor(() => {
      expect(api.delete).toHaveBeenCalledWith('/api/memberships/membership-target/');
    });
    expect(toast.success).toHaveBeenCalledWith('Member removed');
  });
});
