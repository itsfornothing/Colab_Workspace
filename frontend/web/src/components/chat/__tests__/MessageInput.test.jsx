import { fireEvent, render, screen } from '@testing-library/react';
import MessageInput from '@/components/chat/MessageInput';

jest.mock('lucide-react', () => ({
  Paperclip: () => null,
  Send: () => null,
  X: () => null,
}));

describe('MessageInput', () => {
  test('exposes accessible names for the message field and send button', () => {
    const onSend = jest.fn();
    render(<MessageInput onSend={onSend} />);

    const field = screen.getByRole('textbox', { name: 'Message' });
    fireEvent.change(field, { target: { value: 'Hello team' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    expect(onSend).toHaveBeenCalledWith({ content: 'Hello team', files: [] });
  });
});
