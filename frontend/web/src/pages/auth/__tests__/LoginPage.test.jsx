import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';
import LoginPage from '@/pages/auth/LoginPage';

jest.mock('@/hooks/useAuth', () => ({
  __esModule: true,
  useAuth: jest.fn(),
}));

jest.mock('react-hot-toast', () => ({
  __esModule: true,
  default: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
  },
}));

jest.mock('lucide-react', () => ({
  Eye: () => null,
  EyeOff: () => null,
}));

const login = jest.fn();

function renderPage() {
  return render(
    <MemoryRouter
      initialEntries={['/login']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/workspaces" element={<div>Workspaces Page</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

function submitCredentials(container, email, password) {
  fireEvent.change(screen.getByPlaceholderText('you@company.com'), {
    target: { value: email },
  });
  fireEvent.change(container.querySelector('input[autocomplete="current-password"]'), {
    target: { value: password },
  });
  fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));
}

beforeEach(() => {
  jest.clearAllMocks();
  useAuth.mockReturnValue({ login });
});

describe('LoginPage', () => {
  test('prefers the backend error field when login fails', async () => {
    login.mockRejectedValueOnce({
      response: {
        status: 401,
        data: {
          error: 'Invalid credentials.',
          detail: 'Detail fallback',
          message: 'Message fallback',
        },
      },
    });

    const { container } = renderPage();
    submitCredentials(container, 'user@example.com', 'wrong-password');

    await waitFor(() => {
      expect(screen.getByText('Invalid credentials.')).toBeInTheDocument();
    });
    expect(toast.error).toHaveBeenCalledWith('Invalid credentials.');
    expect(screen.queryByText('Workspaces Page')).not.toBeInTheDocument();
  });

  test('uses the backend detail field when error is absent', async () => {
    login.mockRejectedValueOnce({
      response: {
        status: 401,
        data: {
          detail: 'Authentication failed.',
          message: 'Message fallback',
        },
      },
    });

    const { container } = renderPage();
    submitCredentials(container, 'user@example.com', 'wrong-password');

    await waitFor(() => {
      expect(screen.getByText('Authentication failed.')).toBeInTheDocument();
    });
    expect(toast.error).toHaveBeenCalledWith('Authentication failed.');
  });

  test('uses the backend message field when error and detail are absent', async () => {
    login.mockRejectedValueOnce({
      response: {
        status: 401,
        data: { message: 'Unable to sign in with those details.' },
      },
    });

    const { container } = renderPage();
    submitCredentials(container, 'user@example.com', 'wrong-password');

    await waitFor(() => {
      expect(screen.getByText('Unable to sign in with those details.')).toBeInTheDocument();
    });
    expect(toast.error).toHaveBeenCalledWith('Unable to sign in with those details.');
  });

  test('shows a generic sign-in failure for an HTTP error with an unexpected body', async () => {
    login.mockRejectedValueOnce({
      response: {
        status: 502,
        data: '<html>Bad Gateway</html>',
      },
    });

    const { container } = renderPage();
    submitCredentials(container, 'user@example.com', 'wrong-password');

    await waitFor(() => {
      expect(screen.getByText('Sign-in failed. Please try again.')).toBeInTheDocument();
    });
    expect(toast.error).toHaveBeenCalledWith('Sign-in failed. Please try again.');
  });

  test('shows a server-unreachable message when no response is received', async () => {
    login.mockRejectedValueOnce(new Error('Network Error'));

    const { container } = renderPage();
    submitCredentials(container, 'user@example.com', 'wrong-password');

    await waitFor(() => {
      expect(
        screen.getByText('Unable to reach the server. Please try again.'),
      ).toBeInTheDocument();
    });
    expect(toast.error).toHaveBeenCalledWith(
      'Unable to reach the server. Please try again.',
    );
  });

  test('preserves form validation before calling login', () => {
    const { container } = renderPage();
    const form = container.querySelector('form');
    const emailInput = screen.getByPlaceholderText('you@company.com');
    const passwordInput = container.querySelector(
      'input[autocomplete="current-password"]',
    );

    // Submit directly to exercise the component validation handlers.
    fireEvent.submit(form);
    expect(screen.getByText('Email is required')).toBeInTheDocument();

    fireEvent.change(emailInput, { target: { value: 'not-an-email' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.submit(form);
    expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();

    fireEvent.change(emailInput, { target: { value: 'user@example.com' } });
    fireEvent.change(passwordInput, { target: { value: '' } });
    fireEvent.submit(form);
    expect(screen.getByText('Password is required')).toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();
  });

  test('preserves successful login navigation', async () => {
    login.mockResolvedValueOnce({});

    const { container } = renderPage();
    submitCredentials(container, 'user@example.com', 'correct-password');

    await waitFor(() => {
      expect(screen.getByText('Workspaces Page')).toBeInTheDocument();
    });
    expect(login).toHaveBeenCalledWith('user@example.com', 'correct-password');
    expect(toast.success).toHaveBeenCalledWith('Welcome back!');
    expect(toast.error).not.toHaveBeenCalled();
  });
});
