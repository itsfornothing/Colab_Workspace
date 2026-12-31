import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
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

function createDeferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

beforeEach(() => {
  jest.clearAllMocks();
  useAuth.mockReturnValue({ login });
});

describe('LoginPage', () => {
  // ---- Gateway / backend error mapping tests (feature branch) ----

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

  // ---- AUD-005 validation and UX tests (main branch) ----

  test('shows validation errors before calling the login API', () => {
    renderPage();

    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Email is required');

    fireEvent.change(screen.getByLabelText('Email address'), {
      target: { value: 'not-an-email' },
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'password123' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));
    expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Email address'), {
      target: { value: 'user@example.com' },
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: '' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));
    expect(screen.getByText('Password is required')).toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();
  });

  test('submits trimmed email, shows loading, and navigates on success', async () => {
    const loginRequest = createDeferred();
    login.mockReturnValueOnce(loginRequest.promise);

    renderPage();
    fireEvent.change(screen.getByLabelText('Email address'), {
      target: { value: '  user@example.com  ' },
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'password123' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));

    expect(login).toHaveBeenCalledWith('user@example.com', 'password123');
    expect(screen.getByLabelText('Email address')).toBeDisabled();
    expect(screen.getByLabelText('Password')).toBeDisabled();
    expect(screen.queryByText('Workspaces Page')).not.toBeInTheDocument();

    await act(async () => {
      loginRequest.resolve({});
    });

    await waitFor(() => {
      expect(screen.getByText('Workspaces Page')).toBeInTheDocument();
    });
    expect(toast.success).toHaveBeenCalledWith('Welcome back!');
  });

  test('shows backend error and remains on the login page when login fails', async () => {
    login.mockRejectedValueOnce({
      response: { data: { detail: 'Invalid email or password.' } },
    });

    renderPage();
    fireEvent.change(screen.getByLabelText('Email address'), {
      target: { value: 'user@example.com' },
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'wrongpassword' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Invalid email or password.');
    });
    expect(toast.error).toHaveBeenCalledWith('Invalid email or password.');
    expect(screen.queryByText('Workspaces Page')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Email address')).not.toBeDisabled();
    expect(screen.getByLabelText('Password')).not.toBeDisabled();
    expect(screen.getByRole('button', { name: /Show password/i })).not.toBeDisabled();
  });

  test('rejects whitespace-only email without calling the login API', () => {
    renderPage();

    fireEvent.change(screen.getByLabelText('Email address'), {
      target: { value: '   ' },
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'password123' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));

    expect(screen.getByRole('alert')).toHaveTextContent('Email is required');
    expect(login).not.toHaveBeenCalled();
  });

  test('prevents duplicate submissions and disables controls while login is pending', async () => {
    const loginRequest = createDeferred();
    login.mockReturnValueOnce(loginRequest.promise);

    renderPage();
    fireEvent.change(screen.getByLabelText('Email address'), {
      target: { value: 'user@example.com' },
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'password123' },
    });

    const submitButton = screen.getByRole('button', { name: /Sign In/i });
    fireEvent.click(submitButton);
    fireEvent.click(submitButton);
    fireEvent.submit(submitButton.closest('form'));

    expect(login).toHaveBeenCalledTimes(1);
    expect(submitButton).toBeDisabled();
    expect(screen.getByLabelText('Email address')).toBeDisabled();
    expect(screen.getByLabelText('Password')).toBeDisabled();
    expect(screen.getByRole('button', { name: /Show password/i })).toBeDisabled();

    await act(async () => {
      loginRequest.resolve({});
    });

    await waitFor(() => {
      expect(screen.getByText('Workspaces Page')).toBeInTheDocument();
    });
    expect(login).toHaveBeenCalledTimes(1);
  });

  test('clears validation errors when email or password is edited', () => {
    renderPage();

    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Email is required');

    fireEvent.change(screen.getByLabelText('Email address'), {
      target: { value: 'user@example.com' },
    });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Password is required');

    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'password123' },
    });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();
  });

  test('uses a fallback error message when API error has no detail or message', async () => {
    login.mockRejectedValueOnce({
      response: { data: {} },
    });

    renderPage();
    fireEvent.change(screen.getByLabelText('Email address'), {
      target: { value: 'user@example.com' },
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'wrongpassword' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Sign-in failed. Please try again.');
    });
    expect(toast.error).toHaveBeenCalledWith('Sign-in failed. Please try again.');
    expect(screen.queryByText('Workspaces Page')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Email address')).not.toBeDisabled();
    expect(screen.getByLabelText('Password')).not.toBeDisabled();
    expect(screen.getByRole('button', { name: /Show password/i })).not.toBeDisabled();
  });

  test('toggles password visibility with an accessible label', () => {
    renderPage();
    const passwordInput = screen.getByLabelText('Password');
    expect(passwordInput).toHaveAttribute('type', 'password');

    fireEvent.click(screen.getByRole('button', { name: /Show password/i }));
    expect(passwordInput).toHaveAttribute('type', 'text');

    fireEvent.click(screen.getByRole('button', { name: /Hide password/i }));
    expect(passwordInput).toHaveAttribute('type', 'password');
  });
});
