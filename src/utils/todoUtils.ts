import type { Todo, FilterType } from '../types/todo.types';


export function filterTodos(todos: Todo[], filter: FilterType): Todo[] {
  switch (filter) {
    case 'active':
      return todos.filter((todo) => !todo.completed);
    case 'completed':
      return todos.filter((todo) => todo.completed);
    default:
      return todos;
  }
}
export function calculateCompletedCount(todos: Todo[]): number {
  return todos.filter((todo) => todo.completed).length;
}
