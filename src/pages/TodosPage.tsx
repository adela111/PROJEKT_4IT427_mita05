import { useTodos } from '../hooks/useTodos';
import AddTodoForm from '../components/AddTodoForm';
import TodoItem from '../components/TodoItem';
import TodoFilter from '../components/TodoFilter';
import TodoStats from '../components/TodoStats';
import styles from '../App.module.css';

function TodosPage() {
  const { todos, loading, error, filter, setFilter, stats, toggleTodo, removeTodo } = useTodos();

  if (loading) {
    return <p>Nacitavam todos...</p>;
  }
  if (error) {
    return <p>Chyba pri nacitani {error}</p>;
  }
  return (
    <div className={styles.app}>
      <h1 className={styles.title}>Moje todos</h1>
      <TodoStats total={stats.total} completed={stats.completed} remaining={stats.remaining} />

      <AddTodoForm />

      <TodoFilter current={filter} onChange={setFilter} />
      <div className={styles.list}>
        {todos.length === 0 ? (
          <p>Nie su ziadne todos (zatial)</p>
        ) : (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              id={todo.id}
              title={todo.title}
              completed={todo.completed}
              onToggle={toggleTodo}
              onRemove={removeTodo}/>
          ))
        )}
      </div>
    </div>
  );
}
export default TodosPage;
