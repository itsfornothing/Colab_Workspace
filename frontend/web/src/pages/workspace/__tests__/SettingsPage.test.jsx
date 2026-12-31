import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '@/lib/axiosClient';
import SettingsPage from '../SettingsPage';

jest.mock('@/lib/axiosClient', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    patch: jest.fn(),
    delete: jest.fn(),
  },
}));

jest.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({ user: { id: 'user-1' } }),
}));

jest.mock('@/stores/workspaceStore', () => ({
  useWorkspaceStore: () => ({ workspaces: [] }),
}));

jest.mock('react-hot-toast', () => ({
  __esModule: true,
  default: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

jest.mock('lucide-react', () => ({
  Save: () => null,
  Trash2: () => null,
  AlertTriangle: () => null,
  AlertCircle: () => null,
}));

jest.mock('@/components/ui/Modal', () => ({
  __esModule: true,
  default: () => null,
}));

const WORKSPACE_ID = 'ws-1';

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter
        initialEntries={[`/w/${WORKSPACE_ID}/settings`]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/w/:workspaceId/settings" element={<SettingsPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('SettingsPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    api.get.mockResolvedValue({
      data: { id: WORKSPACE_ID, name: 'Acme', description: 'Team workspace' },
    });
    api.patch.mockResolvedValue({
      data: { id: WORKSPACE_ID, name: 'Acme Updated', description: 'Team workspace' },
    });
    api.delete.mockResolvedValue({ data: { message: 'Workspace deleted.' } });
  });

  test('loads workspace settings and saves edits through the workspace detail endpoint', async () => {
    renderPage();

    const nameInput = await screen.findByLabelText('Workspace name');
    expect(nameInput).toHaveValue('Acme');
    expect(screen.getByLabelText('Description')).toHaveValue('Team workspace');

    fireEvent.change(nameInput, { target: { value: 'Acme Updated' } });
    fireEvent.click(screen.getByRole('button', { name: /Save changes/i }));

    await waitFor(() => {
      expect(api.patch).toHaveBeenCalledWith(`/api/workspaces/${WORKSPACE_ID}/`, {
        name: 'Acme Updated',
        description: 'Team workspace',
      });
    });
    expect(toast.success).toHaveBeenCalledWith('Settings saved');
  });

  test('shows a retryable error state instead of an editable empty form when loading fails', async () => {
    api.get.mockRejectedValueOnce({
      response: { data: { detail: 'Workspace unavailable.' } },
    });
    renderPage();

    expect(await screen.findByText('Failed to load workspace settings')).toBeInTheDocument();
    expect(screen.getByText('Workspace unavailable.')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByLabelText('Workspace name')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Delete Workspace/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));

    expect(await screen.findByLabelText('Workspace name')).toHaveValue('Acme');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  test('reports API errors when saving settings fails', async () => {
    api.patch.mockRejectedValueOnce({
      response: { data: { detail: 'Workspace name is already taken.' } },
    });
    renderPage();

    await screen.findByLabelText('Workspace name');
    fireEvent.click(screen.getByRole('button', { name: /Save changes/i }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Workspace name is already taken.');
    });
  });
});
