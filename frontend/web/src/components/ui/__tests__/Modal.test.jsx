import { useState } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import Modal from '@/components/ui/Modal';

function Harness() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>Open modal</button>
      <Modal open={open} onClose={() => setOpen(false)} title="Test Modal">
        <p>Modal body</p>
        <button type="button" onClick={() => setOpen(false)}>Cancel</button>
      </Modal>
    </>
  );
}

describe('Modal', () => {
  test('closes when Cancel is clicked', async () => {
    render(<Harness />);
    expect(screen.getByRole('dialog', { name: 'Test Modal' })).toBeInTheDocument();
    expect(screen.getByText('Modal body')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    await waitFor(() => {
      expect(screen.queryByText('Modal body')).not.toBeInTheDocument();
    });
  });

  test('closes when the close icon is clicked', async () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Close modal' }));
    await waitFor(() => {
      expect(screen.queryByText('Modal body')).not.toBeInTheDocument();
    });
  });

  test('closes when the overlay is clicked', async () => {
    const { container } = render(<Harness />);
    const overlay = container.querySelector('.fixed.inset-0 > div');
    fireEvent.click(overlay);
    await waitFor(() => {
      expect(screen.queryByText('Modal body')).not.toBeInTheDocument();
    });
  });

  test('closes when Escape is pressed', async () => {
    render(<Harness />);
    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByText('Modal body')).not.toBeInTheDocument();
    });
  });

  test('can be reopened after closing', async () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    await waitFor(() => {
      expect(screen.queryByText('Modal body')).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Open modal' }));
    expect(await screen.findByText('Modal body')).toBeInTheDocument();
  });
});
