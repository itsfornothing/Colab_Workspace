import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '@/lib/axiosClient';
import { useWorkspaceStore } from '@/stores/workspaceStore';
import WorkspacePickerPage from '@/pages/WorkspacePickerPage';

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

function createDeferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false, retryDelay: 0 },
      mutations: { retry: false },
    },
  });

  const utils = render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter
        initialEntries={['/workspaces']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/workspaces" element={<WorkspacePickerPage />} />
          <Route path="/w/:workspaceId/home" element={<div>Workspace Home</div>} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );

  return { ...utils, queryClient };
}

const workspaces = [
  { id: 'ws-1', name: 'Team Alpha', member_count: 5, role: 'admin' },
  { id: 'ws-2', name: 'Team Beta', member_count: 2 },
];

async function openCreateModal() {
  expect(await screen.findByText('No workspaces yet')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /Create new workspace/i }));
  return screen.getByLabelText('Workspace name');
}

beforeEach(() => {
  jest.clearAllMocks();
  localStorage.clear();
  useWorkspaceStore.setState({ currentWorkspaceId: null, workspaces: [], channels: [] });
});

describe('WorkspacePickerPage', () => {
  // ---- CR-001 validation and switching tests (main branch) ----

  test('loads and displays workspaces from the existing list endpoint', async () => {
    api.get.mockResolvedValueOnce({ data: workspaces });

    renderPage();

    expect(await screen.findByText('Team Alpha')).toBeInTheDocument();
    expect(screen.getByText('Team Beta')).toBeInTheDocument();
    expect(api.get).toHaveBeenCalledWith('/api/workspaces/list/');
    expect(useWorkspaceStore.getState().workspaces).toEqual(workspaces);
  });

  describe('workspace name validation', () => {
    test.each([
      ['', 'Workspace name is required'],
      ['   ', 'Workspace name is required'],
      [' a ', 'Workspace name must be at least 2 characters'],
      ['a'.repeat(101), 'Workspace name must be less than 100 characters'],
    ])('rejects %j without calling the create API', async (input, expectedError) => {
      api.get.mockResolvedValue({ data: [] });
      api.post.mockResolvedValue({ data: {} });

      renderPage();
      const nameInput = await openCreateModal();

      fireEvent.change(nameInput, { target: { value: input } });
      fireEvent.click(screen.getByRole('button', { name: /^Create workspace$/i }));

      expect(screen.getByRole('alert')).toHaveTextContent(expectedError);
      expect(api.post).not.toHaveBeenCalled();
    });

    test.each([
      ['ab', 'ab'],
      ['  abc  ', 'abc'],
      ['a'.repeat(100), 'a'.repeat(100)],
    ])('accepts valid input %j and submits it trimmed as %j', async (input, expected) => {
      api.get.mockResolvedValue({ data: [] });
      api.post
        .mockResolvedValueOnce({ data: { workspace: { id: 'ws-created' } } })
        .mockResolvedValueOnce({ data: { workspace_id: 'ws-created' } });

      renderPage();
      const nameInput = await openCreateModal();

      fireEvent.change(nameInput, { target: { value: input } });
      fireEvent.change(screen.getByLabelText('Description (optional)'), {
        target: { value: '  Shared notes  ' },
      });
      fireEvent.click(screen.getByRole('button', { name: /^Create workspace$/i }));

      await waitFor(() => {
        expect(api.post).toHaveBeenNthCalledWith(1, '/api/workspaces/', {
          name: expected,
          description: 'Shared notes',
        });
      });
      expect(await screen.findByText('Workspace Home')).toBeInTheDocument();
    });
  });

  test('settles a pending switch only after the API succeeds, then navigates', async () => {
    api.get.mockResolvedValueOnce({ data: workspaces });
    const switchRequest = createDeferred();
    api.post.mockReturnValueOnce(switchRequest.promise);

    const { queryClient } = renderPage();
    const invalidateSpy = jest.spyOn(queryClient, 'invalidateQueries');
    const card = await screen.findByRole('button', { name: /Team Alpha/ });
    const otherCard = screen.getByRole('button', { name: /Team Beta/ });

    fireEvent.click(card);

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/api/workspaces/switch/', { workspace_id: 'ws-1' });
    });
    expect(screen.queryByText('Workspace Home')).not.toBeInTheDocument();
    expect(useWorkspaceStore.getState().currentWorkspaceId).toBeNull();
    expect(localStorage.getItem('current_workspace_id')).toBeNull();
    expect(card).toBeDisabled();
    expect(otherCard).toBeDisabled();
    expect(card).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByLabelText('Switching workspace')).toBeInTheDocument();

    fireEvent.click(card);
    fireEvent.click(otherCard);
    expect(api.post).toHaveBeenCalledTimes(1);

    await act(async () => {
      switchRequest.resolve({ data: { workspace_id: 'ws-1' } });
    });

    await waitFor(() => {
      expect(screen.getByText('Workspace Home')).toBeInTheDocument();
    });
    expect(useWorkspaceStore.getState().currentWorkspaceId).toBe('ws-1');
    expect(localStorage.getItem('current_workspace_id')).toBe('ws-1');
    expect(toast.success).toHaveBeenCalledWith('Switched workspace successfully!');
    expect(invalidateSpy).not.toHaveBeenCalled();
  });

  test('keeps the user on the picker when the switch API fails', async () => {
    api.get.mockResolvedValueOnce({ data: workspaces });
    api.post.mockRejectedValueOnce({ response: { data: { detail: 'Not a member.' } } });

    renderPage();
    const card = await screen.findByRole('button', { name: /Team Alpha/ });

    fireEvent.click(card);

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Not a member.');
    });
    expect(screen.queryByText('Workspace Home')).not.toBeInTheDocument();
    expect(useWorkspaceStore.getState().currentWorkspaceId).toBeNull();
    expect(localStorage.getItem('current_workspace_id')).toBeNull();
    expect(screen.queryByLabelText('Switching workspace')).not.toBeInTheDocument();
    await waitFor(() => expect(card).not.toBeDisabled());
    expect(toast.success).not.toHaveBeenCalled();
  });

  test('shows loading state and blocks duplicate creation while pending', async () => {
    api.get.mockResolvedValue({ data: [] });
    const createRequest = createDeferred();
    const switchRequest = createDeferred();
    api.post
      .mockReturnValueOnce(createRequest.promise)
      .mockReturnValueOnce(switchRequest.promise);

    const { queryClient } = renderPage();
    const invalidateSpy = jest.spyOn(queryClient, 'invalidateQueries');
    const nameInput = await openCreateModal();
    fireEvent.change(nameInput, { target: { value: ' New Space ' } });
    fireEvent.click(screen.getByRole('button', { name: /^Create workspace$/i }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/api/workspaces/', {
        name: 'New Space',
        description: '',
      });
    });

    const submitButton = screen.getByRole('button', { name: 'Create workspace' });
    const cancelButton = screen.getByRole('button', { name: /Cancel/i });
    const form = submitButton.closest('form');
    expect(nameInput).toBeDisabled();
    expect(screen.getByLabelText('Description (optional)')).toBeDisabled();
    expect(cancelButton).toBeDisabled();
    expect(submitButton).toBeDisabled();
    expect(submitButton).toHaveAttribute('aria-busy', 'true');
    expect(form).toHaveAttribute('aria-busy', 'true');
    expect(submitButton.querySelector('.spinner')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Create new workspace/i })).toBeDisabled();

    fireEvent.submit(form);
    expect(api.post).toHaveBeenCalledTimes(1);

    await act(async () => {
      createRequest.resolve({ data: { workspace: { id: 'ws-new' } } });
    });

    await waitFor(() => {
      expect(api.post).toHaveBeenNthCalledWith(2, '/api/workspaces/switch/', {
        workspace_id: 'ws-new',
      });
    });
    expect(screen.queryByText('Workspace Home')).not.toBeInTheDocument();
    expect(useWorkspaceStore.getState().currentWorkspaceId).toBeNull();
    expect(localStorage.getItem('current_workspace_id')).toBeNull();
    expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['workspaces'] });

    await act(async () => {
      switchRequest.resolve({ data: { workspace_id: 'ws-new' } });
    });

    await waitFor(() => {
      expect(screen.getByText('Workspace Home')).toBeInTheDocument();
    });
    expect(useWorkspaceStore.getState().currentWorkspaceId).toBe('ws-new');
    expect(localStorage.getItem('current_workspace_id')).toBe('ws-new');
    expect(toast.success).toHaveBeenCalledWith('Workspace created successfully!');
    expect(toast.success).not.toHaveBeenCalledWith('Switched workspace successfully!');
    expect(api.post).toHaveBeenCalledTimes(2);
  });

  test('created workspace stays unselected and does not navigate when auto-switch fails', async () => {
    api.get.mockResolvedValue({ data: [] });
    api.post
      .mockResolvedValueOnce({ data: { workspace: { id: 'ws-new' } } })
      .mockRejectedValueOnce({ response: { data: { detail: 'Switch failed' } } });

    renderPage();
    const nameInput = await openCreateModal();
    fireEvent.change(nameInput, { target: { value: 'New Space' } });
    fireEvent.click(screen.getByRole('button', { name: /^Create workspace$/i }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Switch failed');
    });
    expect(screen.queryByText('Workspace Home')).not.toBeInTheDocument();
    expect(useWorkspaceStore.getState().currentWorkspaceId).toBeNull();
    expect(localStorage.getItem('current_workspace_id')).toBeNull();
    expect(toast.success).toHaveBeenCalledWith('Workspace created successfully!');
    expect(toast.success).not.toHaveBeenCalledWith('Switched workspace successfully!');
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Create new workspace/i })).not.toBeDisabled();
    });
  });

  test('keeps the modal open and shows the error when workspace creation fails', async () => {
    api.get.mockResolvedValue({ data: [] });
    api.post.mockRejectedValueOnce({ response: { data: { detail: 'Name already taken' } } });

    renderPage();
    const nameInput = await openCreateModal();
    fireEvent.change(nameInput, { target: { value: 'Duplicate' } });
    fireEvent.click(screen.getByRole('button', { name: /^Create workspace$/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Name already taken');
    });
    expect(toast.error).toHaveBeenCalledWith('Name already taken');
    expect(nameInput).not.toBeDisabled();
    expect(screen.queryByText('Workspace Home')).not.toBeInTheDocument();
    expect(useWorkspaceStore.getState().currentWorkspaceId).toBeNull();
    expect(api.post).toHaveBeenCalledTimes(1);
    expect(api.post).toHaveBeenCalledWith('/api/workspaces/', {
      name: 'Duplicate',
      description: '',
    });
  });

  // ---- Gateway / accessibility / error-shape tests (feature branch) ----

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
    renderPage();

    expect(await screen.findByText('Existing Workspace')).toBeInTheDocument();
    expect(screen.getByText('3 members')).toBeInTheDocument();
  });

  test('extracts backend error/detail/message shapes when workspace creation fails', async () => {
    api.get.mockResolvedValue({ data: [] });
    api.post.mockRejectedValue({
      response: {
        data: { name: ['Workspace name is already taken.'] },
      },
    });

    renderPage();
    const nameInput = await openCreateModal();
    fireEvent.change(nameInput, {
      target: { value: 'Duplicate' },
    });
    fireEvent.click(screen.getByRole('button', { name: /^Create workspace$/i }));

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
    renderPage();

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
    api.get.mockResolvedValue({ data: [] });
    renderPage();
    await openCreateModal();

    const description = screen.getByLabelText('Description (optional)');
    expect(description.tagName).toBe('TEXTAREA');
    expect(description).toHaveAttribute('id', 'workspace-picker-description');
  });

  test('invalidates workspaces with React Query v5 object syntax after create', async () => {
    api.get.mockResolvedValue({ data: [] });
    api.post.mockImplementation((url) => {
      if (url === '/api/workspaces/') {
        return Promise.resolve({
          data: { workspace: { id: 'ws-new', name: 'New Workspace' } },
        });
      }
      if (url === '/api/workspaces/switch/') {
        return Promise.resolve({ data: { workspace_id: 'ws-new' } });
      }
      return Promise.reject(new Error(`Unexpected POST ${url}`));
    });
    const { queryClient } = renderPage();
    const invalidateSpy = jest.spyOn(queryClient, 'invalidateQueries');

    const nameInput = await openCreateModal();
    expect(nameInput).toHaveAccessibleName('Workspace name');
    fireEvent.change(nameInput, {
      target: { value: 'New Workspace' },
    });
    fireEvent.click(screen.getByRole('button', { name: /^Create workspace$/i }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/api/workspaces/', {
        name: 'New Workspace',
        description: '',
      });
      expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['workspaces'] });
      expect(screen.getByText('Workspace Home')).toBeInTheDocument();
    });
  });
});
