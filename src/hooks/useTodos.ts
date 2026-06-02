import { useContext, useState } from 'react';
import { TodoContext } from '../context/TodoContext';
import { filterTodos, calculateCompletedCount } from '../utils/todoUtils';
import type { FilterType } from '../types/todo.types';

export function useTodos() {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error('useTodos must be used inside TodoProvider');
  }

  const { todos, loading, error, addTodo, removeTodo, toggleTodo } = context;
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTodos = filterTodos(todos, filter);

  const stats = {
    total: todos.length,
    completed: calculateCompletedCount(todos),
    remaining: todos.length - calculateCompletedCount(todos),
  };

  return {
    todos: filteredTodos, loading, error,filter,setFilter,
    stats,addTodo,removeTodo,toggleTodo,
  };
}
