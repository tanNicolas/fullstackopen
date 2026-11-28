import '@testing-library/jest-dom/vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import Todo from './Todo';

describe('Todo', () => {
  const baseTodo = { id: 1, text: 'Buy milk', done: false };

  afterEach(() => {
    cleanup();
  });

  it('renders undone todo with delete and complete buttons', () => {
    render(
      <Todo todo={baseTodo} deleteTodo={vi.fn()} completeTodo={vi.fn()} />
    );

    expect(screen.getByText('Buy milk')).toBeInTheDocument();
    expect(screen.getByText('This todo is not done')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Delete/i })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /set as done/i })
    ).toBeInTheDocument();
  });

  it('renders done todo without complete button', () => {
    const doneTodo = { ...baseTodo, done: true };
    render(
      <Todo todo={doneTodo} deleteTodo={vi.fn()} completeTodo={vi.fn()} />
    );

    expect(screen.getByText('This todo is done')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Delete/i })).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /set as done/i })
    ).not.toBeInTheDocument();
  });

  it('calls deleteTodo with the todo when delete is clicked', () => {
    const deleteTodo = vi.fn();
    render(
      <Todo todo={baseTodo} deleteTodo={deleteTodo} completeTodo={vi.fn()} />
    );

    fireEvent.click(screen.getByRole('button', { name: /Delete/i }));
    expect(deleteTodo).toHaveBeenCalledTimes(1);
    expect(deleteTodo).toHaveBeenCalledWith(baseTodo);
  });

  it('calls completeTodo with the todo when set as done is clicked', () => {
    const completeTodo = vi.fn();
    render(
      <Todo todo={baseTodo} deleteTodo={vi.fn()} completeTodo={completeTodo} />
    );

    fireEvent.click(screen.getByRole('button', { name: /set as done/i }));
    expect(completeTodo).toHaveBeenCalledTimes(1);
    expect(completeTodo).toHaveBeenCalledWith(baseTodo);
  });
});
