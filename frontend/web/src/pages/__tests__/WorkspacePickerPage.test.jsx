import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '@/lib/axiosClient';
import { useAuth } from '@/hooks/useAuth';
import WorkspacePickerPage from '../WorkspacePickerPage';

jest.mock('@/lib/axiosClient', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
  },
}));

jest.mock('@/hooks/useAuth', () => ({
  useAuth: jest.fn(),
}));

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate,
}));

jest.mock('react-hot-toast', () => ({
  __esModule: true,
  default: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

jest.mock('lucide-react', () => ({
  Plus: () => null,
  Users: () => null,
  AlertCircle: () => null,
  CheckCircle2: () => null,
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

function renderPage(queryClient) {
  return render(
    <QueryClientProvider client={queryClient}>
      <WorkspacePickerPage />
    </QueryClientProvider>,
  );
}

function createQueryClient() {
  return new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
}

describe('WorkspacePickerPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({
      user: { id: 'user-1', full_name: 'Test User' },
    });
    api.get.mockResolvedValue({ data: [] });
    api.post.mockResolvedValue({ data: {} });
  });

  test('renders workspaces returned by the list endpoint', async () => {
    api.get.mockResolvedValue({
      data: [
        {
          id: 'ws-1',
          name: 'Existing Workspace',
          member_count: 3,
          role: 'admin',
        },
      ],
    });
    renderPage(createQueryClient());

    expect(await screen.findByText('Existing Workspace')).toBeInTheDocument();
    expect(screen.getByText('3 members')).toBeInTheDocument();
  });

  test('extracts backend error/detail/message shapes when workspace creation fails', async () => {
    api.post.mockRejectedValue({
      response: {
        data: { name: ['Workspace name is already taken.'] },
      },
    });
    renderPage(createQueryClient());

    await screen.findByText('No workspaces yet');
    fireEvent.click(screen.getByRole('button', { name: /Create new workspace/i }));
    fireEvent.change(screen.getByPlaceholderText('e.g., Acme Corp, Marketing Team'), {
      target: { value: 'Duplicate' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Create workspace' }));

    expect(
      await screen.findByText('Workspace name is already taken.'),
    ).toBeInTheDocument();
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Workspace name is already taken.');
    });
  });

  test('shows a retryable error state instead of the empty state when loading workspaces fails', async () => {
    let fail = true;
    api.get.mockImplementation(() =>
      fail
        ? Promise.reject({ response: { data: { error: 'Workspace listing failed.' } } })
        : Promise.resolve({
            data: [
              {
                id: 'ws-recovered',
                name: 'Recovered Workspace',
                member_count: 1,
                role: 'member',
              },
            ],
          }),
    );
    renderPage(createQueryClient());

    expect(
      await screen.findByText('Workspace listing failed.', {}, { timeout: 8000 }),
    ).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByText('No workspaces yet')).not.toBeInTheDocument();

    fail = false;
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));

    expect(await screen.findByText('Recovered Workspace')).toBeInTheDocument();
    expect(screen.queryByText('Workspace listing failed.')).not.toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  test('associates the create-workspace description label with its textarea', async () => {
    renderPage(createQueryClient());

    await screen.findByText('No workspaces yet');
    fireEvent.click(screen.getByRole('button', { name: /Create new workspace/i }));

    const description = screen.getByLabelText('Description (optional)');
    expect(description.tagName).toBe('TEXTAREA');
    expect(description).toHaveAttribute('id', 'workspace-picker-description');
  });

  test('invalidates workspaces with React Query v5 object syntax after create', async () => {
    api.post.mockImplementation((url) => {
      if (url === '/api/workspaces/') {
        return Promise.resolve({
          data: { workspace: { id: 'ws-new', name: 'New Workspace' } },
        });
      }
      if (url === '/api/workspaces/switch/') {
        return Promise.resolve({ data: { message: 'Switched.' } });
      }
      return Promise.reject(new Error(`Unexpected POST ${url}`));
    });
    const queryClient = createQueryClient();
    const invalidateSpy = jest.spyOn(queryClient, 'invalidateQueries');
    renderPage(queryClient);

    await screen.findByText('No workspaces yet');
    fireEvent.click(screen.getByRole('button', { name: /Create new workspace/i }));
    fireEvent.change(screen.getByPlaceholderText('e.g., Acme Corp, Marketing Team'), {
      target: { value: 'New Workspace' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Create workspace' }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/api/workspaces/', {
        name: 'New Workspace',
        description: '',
      });
      expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['workspaces'] });
      expect(mockNavigate).toHaveBeenCalledWith('/w/ws-new/home');
    });
  });
});
