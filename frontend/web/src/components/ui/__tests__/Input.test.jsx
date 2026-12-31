import { render, screen } from '@testing-library/react';
import Input from '@/components/ui/Input';

describe('Input', () => {
  test('associates its label with the input for accessible name queries', () => {
    render(<Input label="Workspace name" />);

    const input = screen.getByLabelText('Workspace name');
    expect(input).toBeInTheDocument();
    expect(input.tagName).toBe('INPUT');
  });

  test('respects a caller-supplied id and wires error descriptions', () => {
    render(<Input id="custom-email" label="Email address" error="Enter a valid email" />);

    const input = screen.getByLabelText('Email address');
    expect(input).toHaveAttribute('id', 'custom-email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Enter a valid email');
  });
});
