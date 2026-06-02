import { createContext, useState, useEffect, type ReactNode } from 'react';
import type { Todo } from '../types/todo.types';
import { fetchTodos } from '../api/todos';

type TodoContextValue = {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  addTodo: (title: string) => void;
  removeTodo: (id: number) => void;
  toggleTodo: (id: number) => void;
};

export const TodoContext = createContext<TodoContextValue | null>(null);

interface TodoProviderProps {
  children: ReactNode;
}
export function TodoProvider({ children }: TodoProviderProps) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

// Nacitanie dat z api JSONPlaceholder prvykrat
  useEffect(() => {
    fetchTodos()
      .then((data) => { setTodos(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Chybicka se vloudila');
        setLoading(false);
      });
  }, []); //dependency array=[] je prazdnz, preto sa efekt spusti len raz pri prvotnom nacitani!!!
//aktualizacia titulku pri kazdej zmene
  useEffect(() => {
    const completed = todos.filter((t) => t.completed).length;
    document.title = `Todo: ${completed}/${todos.length} splnene`;
  }, [todos]); //dependency array=[todos] obsahuje todos, teda pri kazdej zmene todos sa pouzije efekt a aktuaizuje sa
  const addTodo = (title: string) => {
    setTodos((prev) => [...prev, { id: Date.now(), title, completed: false }]);
  };

  const removeTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    );
  };

  return (
    <TodoContext.Provider value={{ todos, loading, error, addTodo, removeTodo, toggleTodo }}>
      {children}
    </TodoContext.Provider>
  );
}
