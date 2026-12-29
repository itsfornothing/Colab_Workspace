import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '@/lib/axiosClient';
import DocumentEditorPage from '../DocumentEditorPage';

jest.mock('@/lib/axiosClient', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    patch: jest.fn(),
  },
}));

jest.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({ user: { id: 'user-1', full_name: 'Test User' } }),
}));

jest.mock('@/components/docs/DocEditor', () => ({
  __esModule: true,
  default: ({ docId }) => <div data-testid="doc-editor">{docId}</div>,
}));

jest.mock('react-hot-toast', () => ({
  __esModule: true,
  default: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

jest.mock('react-router-dom', () => ({
  useParams: () => ({ workspaceId: 'ws-1', docId: 'doc-1' }),
  useNavigate: () => jest.fn(),
}));

jest.mock('lucide-react', () => ({
  ArrowLeft: () => null,
  AlertCircle: () => null,
  Save: () => null,
  Users: () => null,
}));

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <DocumentEditorPage />
    </QueryClientProvider>,
  );
}

describe('DocumentEditorPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    api.get.mockResolvedValue({
      data: { id: 'doc-1', title: 'Team Handbook', updated_by: { full_name: 'Test User' } },
    });
    api.patch.mockResolvedValue({ data: { message: 'Title updated.' } });
  });

  test('loads the document and renders the editor', async () => {
    renderPage();

    expect(await screen.findByText('Team Handbook')).toBeInTheDocument();
    expect(screen.getByTestId('doc-editor')).toHaveTextContent('doc-1');
    expect(screen.getByText('Last edited by Test User')).toBeInTheDocument();
  });

  test('shows a retryable error state instead of an empty editor when loading fails', async () => {
    let fail = true;
    api.get.mockImplementation(() =>
      fail
        ? Promise.reject({ response: { data: { detail: 'Document unavailable.' } } })
        : Promise.resolve({ data: { id: 'doc-1', title: 'Recovered Handbook' } }),
    );

    renderPage();

    expect(await screen.findByText('Failed to load document')).toBeInTheDocument();
    expect(screen.getByText('Document unavailable.')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByTestId('doc-editor')).not.toBeInTheDocument();
    expect(screen.queryByText('Untitled')).not.toBeInTheDocument();

    fail = false;
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));

    expect(await screen.findByText('Recovered Handbook')).toBeInTheDocument();
    expect(screen.getByTestId('doc-editor')).toHaveTextContent('doc-1');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  test('shows the API error message when a title update fails', async () => {
    api.patch.mockRejectedValueOnce({
      response: { data: { detail: 'Title update is not allowed.' } },
    });

    renderPage();
    fireEvent.click(await screen.findByText('Team Handbook'));

    const input = screen.getByDisplayValue('Team Handbook');
    fireEvent.change(input, { target: { value: 'New Title' } });
    fireEvent.blur(input);

    await waitFor(() => {
      expect(api.patch).toHaveBeenCalledWith('/api/docs/doc-1/', { title: 'New Title' });
    });
    expect(toast.error).toHaveBeenCalledWith('Title update is not allowed.');
  });
});
