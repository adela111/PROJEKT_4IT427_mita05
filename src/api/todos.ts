import type { Todo } from '../types/todo.types';


export async function fetchTodos(): Promise<Todo[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10');
  if (!response.ok) {
    throw new Error('Nepodarilo sa nacitat :(');
  }
  return response.json();
}
