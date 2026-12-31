import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';
import RegisterPage from '@/pages/auth/RegisterPage';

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
    div: ({ children, initial, animate, transition, ...props }) => (
      <div {...props}>{children}</div>
    ),
  },
}));

jest.mock('lucide-react', () => ({
  Eye: () => null,
  EyeOff: () => null,
}));

const register = jest.fn();

function renderPage() {
  return render(
    <MemoryRouter
      initialEntries={['/register']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<div>Login Page</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

function fillForm({ fullName, email, password, confirm }) {
  const inputs = document.querySelectorAll('input');
  const values = [fullName, email, password, confirm];
  inputs.forEach((input, index) => {
    fireEvent.change(input, { target: { value: values[index] } });
  });
}

describe('RegisterPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({ register });
  });

  test.each([
    [{ error: 'Email already registered.' }, 'Email already registered.'],
    [{ detail: 'Registration is temporarily unavailable.' }, 'Registration is temporarily unavailable.'],
    [{ email: ['Enter a valid email address.'] }, 'Enter a valid email address.'],
  ])('displays backend error responses instead of a generic failure (%o)', async (data, expected) => {
    register.mockRejectedValue({ response: { data } });
    renderPage();

    fillForm({
      fullName: 'Test Person',
      email: 'person@example.com',
      password: 'StrongPass1!',
      confirm: 'StrongPass1!',
    });
    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));

    expect(await screen.findByText(expected)).toBeInTheDocument();
  });

  test('falls back to a generic message for network or unrecognized errors', async () => {
    register.mockRejectedValue(new Error('Network Error'));
    renderPage();

    fillForm({
      fullName: 'Test Person',
      email: 'person@example.com',
      password: 'StrongPass1!',
      confirm: 'StrongPass1!',
    });
    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));

    expect(await screen.findByText('Registration failed')).toBeInTheDocument();
  });

  test('navigates to login after successful registration', async () => {
    register.mockResolvedValue({ message: 'Account created.' });
    renderPage();

    fillForm({
      fullName: 'Test Person',
      email: 'person@example.com',
      password: 'StrongPass1!',
      confirm: 'StrongPass1!',
    });
    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));

    await waitFor(() => {
      expect(register).toHaveBeenCalledWith({
        full_name: 'Test Person',
        email: 'person@example.com',
        password: 'StrongPass1!',
      });
    });
    expect(await screen.findByText('Login Page')).toBeInTheDocument();
    expect(toast.success).toHaveBeenCalledWith('Account created! Please verify your email.');
  });

  test('disables submit when passwords do not match', () => {
    renderPage();

    fillForm({
      fullName: 'Test Person',
      email: 'person@example.com',
      password: 'StrongPass1!',
      confirm: 'DifferentPass1!',
    });

    expect(screen.getByRole('button', { name: 'Create Account' })).toBeDisabled();
    expect(screen.getByText('Passwords do not match')).toBeInTheDocument();
  });
});
