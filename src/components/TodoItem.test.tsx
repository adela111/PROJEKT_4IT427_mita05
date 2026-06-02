import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { TodoItem } from './TodoItem';

const baseTodo = { id: 1, title: 'Kupit mlieko', completed: false };

describe('TodoItem', () => {
  it('zobrazi nazov todocka', () => {
    render(<TodoItem {...baseTodo} onToggle={() => {}} onRemove={() => {}} />);
    expect(screen.getByText('Kupit mlieko')).toBeInTheDocument();
  });

  it('nezobrazí badge "Splnene"ak completed === false', () => {
    render(<TodoItem {...baseTodo} onToggle={() => {}} onRemove={() => {}} />);
    expect(screen.queryByText(/splnene/i)).not.toBeInTheDocument();
  });

  it('zobrazí badge "✓ Splnene" akcompleted === true', () => {
    render(<TodoItem {...baseTodo} completed={true} onToggle={() => {}} onRemove={() => {}} />);
    expect(screen.getByText(/✓ Splnene/i)).toBeInTheDocument();
  });

  it('zavola on toggle pri kliknuti na zmenu stavu', async () => {
    const handleToggle = vi.fn();
    render(<TodoItem {...baseTodo} onToggle={handleToggle} onRemove={() => {}} />);
    await userEvent.click(screen.getByRole('button', { name: /označit ako splnene/i }));
    expect(handleToggle).toHaveBeenCalledWith(1);
    expect(handleToggle).toHaveBeenCalledTimes(1);
  });

  it('zavola onRemove pri kliknuti na zmazat', async () => {
    const handleRemove = vi.fn();
    render(<TodoItem {...baseTodo} onToggle={() => {}} onRemove={handleRemove} />);
    await userEvent.click(screen.getByRole('button', { name: /zmazat/i }));
    expect(handleRemove).toHaveBeenCalledWith(1);
    expect(handleRemove).toHaveBeenCalledTimes(1);
  });
});
