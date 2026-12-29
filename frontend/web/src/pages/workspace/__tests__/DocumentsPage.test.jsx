import { fireEvent, render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import api from '@/lib/axiosClient';
import DocumentsPage from '../DocumentsPage';

jest.mock('@/lib/axiosClient', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    delete: jest.fn(),
  },
}));

jest.mock('react-hot-toast', () => ({
  __esModule: true,
  default: {
    error: jest.fn(),
    success: jest.fn(),
  },
}));

jest.mock('lucide-react', () => ({
  FileText: () => null,
  Plus: () => null,
  Search: () => null,
  MoreHorizontal: () => null,
  Trash2: () => null,
  Edit2: () => null,
  AlertCircle: () => null,
}));

jest.mock('@/components/ui/Modal', () => ({
  __esModule: true,
  default: () => null,
}));

jest.mock('@/components/ui/Dropdown', () => ({
  __esModule: true,
  default: ({ trigger }) => <div>{trigger}</div>,
}));

const WORKSPACE_ID = 'ws-1';

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter
        initialEntries={[`/w/${WORKSPACE_ID}/docs`]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/w/:workspaceId/docs" element={<DocumentsPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('DocumentsPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('shows a retryable error state instead of an empty list when the request fails', async () => {
    api.get.mockRejectedValue(new Error('Request failed with status code 404'));

    renderPage();

    expect(await screen.findByText('Failed to load documents')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByText('No documents yet')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));

    await screen.findByText('Failed to load documents');
    expect(api.get.mock.calls.filter(([url]) => url.startsWith('/api/docs/')).length).toBeGreaterThanOrEqual(2);
  });

  test('keeps the empty state for a successful empty response', async () => {
    api.get.mockResolvedValue({ data: [] });

    renderPage();

    expect(await screen.findByText('No documents yet')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  test('exposes an accessible actions label for each document', async () => {
    api.get.mockResolvedValue({
      data: [
        {
          id: 'doc-1',
          title: 'Team Handbook',
          updated_at: '2026-01-01T00:00:00Z',
        },
      ],
    });

    renderPage();

    expect(await screen.findByText('Team Handbook')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Actions for Team Handbook' }),
    ).toBeInTheDocument();
  });

  test('shows a search-specific empty state when the filter hides all documents', async () => {
    api.get.mockResolvedValue({
      data: [
        {
          id: 'doc-1',
          title: 'Team Handbook',
          updated_at: '2026-01-01T00:00:00Z',
        },
      ],
    });

    renderPage();
    await screen.findByText('Team Handbook');

    fireEvent.change(screen.getByLabelText('Search documents'), {
      target: { value: 'missing' },
    });

    expect(screen.getByText('No documents match your search')).toBeInTheDocument();
    expect(screen.queryByText('No documents yet')).not.toBeInTheDocument();
  });
});
