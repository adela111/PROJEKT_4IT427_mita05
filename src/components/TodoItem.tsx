import styles from './TodoItem.module.css';


interface TodoItemProps {
  id: number;
  title: string;
  completed: boolean;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
}
function TodoItem({ id, title, completed, onToggle, onRemove }: TodoItemProps) {
  return (
    <div className={`${styles.item} ${completed ? styles.completed : ''}`}>
      <span className={styles.title}>{title}</span>
      {completed && <span className={styles.badge}>✓ Splnene</span>}
      <div className={styles.actions}>
        <button className={styles.button} onClick={() => onToggle(id)}>
          {completed ? 'Oznacit ako nesplnene' : 'Označit ako splnene'}
        </button>
        <button
          className={`${styles.button} ${styles.deleteButton}`}
          onClick={() => onRemove(id)}>
          Zmazat
        </button>
      </div>
    </div>
  );
}

export { TodoItem };
export default TodoItem;
