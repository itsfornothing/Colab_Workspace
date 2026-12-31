import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '@/lib/axiosClient';
import { useAuth } from '@/hooks/useAuth';
import ProfilePage from '../ProfilePage';

jest.mock('@/lib/axiosClient', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    patch: jest.fn(),
    post: jest.fn(),
  },
}));

jest.mock('@/hooks/useAuth', () => ({
  useAuth: jest.fn(),
}));

jest.mock('@/stores/uiStore', () => ({
  useUiStore: () => ({
    theme: 'light',
    setTheme: jest.fn(),
  }),
}));

jest.mock('react-router-dom', () => ({
  useNavigate: () => jest.fn(),
}));

jest.mock('react-hot-toast', () => ({
  __esModule: true,
  default: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

jest.mock('lucide-react', () => ({
  ArrowLeft: () => null,
  Camera: () => null,
  Save: () => null,
  Moon: () => null,
  Sun: () => null,
  Monitor: () => null,
}));

const baseProfile = {
  id: 'user-1',
  full_name: 'Old Name',
  email: 'user@example.com',
  avatar_url: null,
};

function renderPage() {
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <ProfilePage />
    </QueryClientProvider>,
  );
}

describe('ProfilePage API contracts', () => {
  let setUser;

  beforeEach(() => {
    jest.clearAllMocks();
    setUser = jest.fn();
    useAuth.mockReturnValue({
      user: baseProfile,
      setUser,
      logout: jest.fn(),
    });
    api.patch.mockResolvedValue({ data: { message: 'Profile updated.' } });
    api.post.mockResolvedValue({ data: { message: 'Password changed.' } });
    api.get.mockResolvedValue({ data: baseProfile });
  });

  test('uses the user-service password change endpoint', async () => {
    const { container } = renderPage();
    const inputs = container.querySelectorAll('input[type="password"]');

    fireEvent.change(inputs[0], { target: { value: 'current-password' } });
    fireEvent.change(inputs[1], { target: { value: 'new-password' } });
    fireEvent.change(inputs[2], { target: { value: 'new-password' } });
    fireEvent.click(screen.getByRole('button', { name: 'Update Password' }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/api/auth/password/change/', {
        current_password: 'current-password',
        new_password: 'new-password',
      });
    });
    expect(toast.success).toHaveBeenCalledWith('Password changed');
  });

  test('refreshes the profile after PATCH so the auth user is not replaced with a message object', async () => {
    api.get.mockResolvedValue({
      data: { ...baseProfile, full_name: 'New Name' },
    });
    renderPage();

    fireEvent.change(screen.getByDisplayValue('Old Name'), {
      target: { value: 'New Name' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    await waitFor(() => {
      expect(api.patch).toHaveBeenCalledWith('/api/auth/profile/', {
        full_name: 'New Name',
      });
      expect(api.get).toHaveBeenCalledWith('/api/auth/profile/');
      expect(setUser).toHaveBeenCalledWith({
        ...baseProfile,
        full_name: 'New Name',
      });
    });
    expect(toast.success).toHaveBeenCalledWith('Profile updated');
  });

  test('reports when avatar upload is not persisted by the server', async () => {
    const { container } = renderPage();
    const fileInput = container.querySelector('input[type="file"]');
    const file = new File(['avatar'], 'avatar.png', { type: 'image/png' });

    fireEvent.change(fileInput, { target: { files: [file] } });

    await waitFor(() => {
      expect(api.patch).toHaveBeenCalledWith(
        '/api/auth/profile/',
        expect.any(FormData),
        { headers: { 'Content-Type': 'multipart/form-data' } },
      );
      expect(api.get).toHaveBeenCalledWith('/api/auth/profile/');
      expect(setUser).toHaveBeenCalledWith(baseProfile);
    });
    expect(toast.error).toHaveBeenCalledWith(
      'Avatar upload is not supported by the server.',
    );
  });

  test('shows success when the refreshed profile contains a new avatar URL', async () => {
    api.get.mockResolvedValue({
      data: { ...baseProfile, avatar_url: 'https://cdn.example.test/avatar.png' },
    });
    const { container } = renderPage();
    const fileInput = container.querySelector('input[type="file"]');
    const file = new File(['avatar'], 'avatar.png', { type: 'image/png' });

    fireEvent.change(fileInput, { target: { files: [file] } });

    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith('Avatar updated');
    });
    expect(toast.error).not.toHaveBeenCalled();
  });
});
