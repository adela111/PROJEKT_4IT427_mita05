import styles from './TodoFilter.module.css';
import type { FilterType } from '../types/todo.types';

interface TodoFilterProps {
  current: FilterType;
  onChange: (filter: FilterType) => void;
}
const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'Vsetky', value: 'all' },
  { label: 'Aktivne', value: 'active' },
  { label: 'Splnene', value: 'completed' },
];

function TodoFilter({ current, onChange }: TodoFilterProps) {
  return (
    <div className={styles.filters}>
      {FILTERS.map((f) => (
        <button
          key={f.value}
          className={`${styles.button} ${current === f.value ? styles.active : ''}`}
          onClick={() => onChange(f.value)}>
          {f.label}
        </button>
      ))}
    </div>
  );
}

export default TodoFilter;
