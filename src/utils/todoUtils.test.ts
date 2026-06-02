import { describe, it, expect } from 'vitest';
import { filterTodos, calculateCompletedCount } from './todoUtils';
import type { Todo } from '../types/todo.types';
// happy path a edge case testy pre filterTodos a calculateCompletedCount
const todos: Todo[] = [
  { id: 1, title: 'Nakupit', completed: false },
  { id: 2, title: 'Spravit semestralku', completed: true },
  { id: 3, title: 'Ustlat', completed: false },
];

describe('filterTodos', () => {
  it('vrati vsetky todocka pri filtri "all"', () => {
    expect(filterTodos(todos, 'all')).toHaveLength(3);
  });

  it('vrati nesplnene todocka pri filtri "active"', () => {
    const result = filterTodos(todos, 'active');
    expect(result).toHaveLength(2);
    expect(result.every((t) => !t.completed)).toBe(true);
  });

  it('vrati splnene todocka pri filtri "completed"', () => {
    const result = filterTodos(todos, 'completed');
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('Spravit semestralku');
  });

  it('vrati prazdne pole pre prazdny zoznam (edge case)', () => {
    expect(filterTodos([], 'all')).toHaveLength(0);
    expect(filterTodos([], 'active')).toHaveLength(0);
    expect(filterTodos([], 'completed')).toHaveLength(0);
  });
});

describe('calculateCompletedCount', () => {
  it('spocita spravne pocet splnenych todocok', () => {
    expect(calculateCompletedCount(todos)).toBe(1);
  });

  it('vrati 0 pre prazdny zoznam (edge case)', () => {
    expect(calculateCompletedCount([])).toBe(0);
  });

  it('vrati spravny pocet ked su vsetky todocka splnene', () => {
    const allCompleted = todos.map((t) => ({ ...t, completed: true }));
    expect(calculateCompletedCount(allCompleted)).toBe(3);
  });
});
