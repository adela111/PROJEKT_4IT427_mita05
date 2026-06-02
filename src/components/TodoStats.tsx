import styles from './TodoStats.module.css';

interface TodoStatsProps {
  total: number;
  completed: number;
  remaining: number;
}

function TodoStats({ total, completed, remaining }: TodoStatsProps) {
  return (
    <div className={styles.stats}>
      <span className={styles.stat}>
        Celkom: <strong>{total}</strong>
      </span>
      <span className={styles.stat}>
        Splnene: <strong>{completed}</strong>
      </span>
      <span className={styles.stat}>
        Zostava splnit: <strong>{remaining}</strong>
      </span>
    </div>
  );
}
export default TodoStats;
