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

const login = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();
  useAuth.mockReturnValue({ login });
});

describe('LoginPage', () => {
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
      response: { data: { error: 'Invalid credentials.' } },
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
      expect(screen.getByRole('alert')).toHaveTextContent('Invalid email or password');
    });
    expect(toast.error).toHaveBeenCalledWith('Invalid email or password');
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
