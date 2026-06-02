import { useState } from 'react';
import { useTodos } from '../hooks/useTodos';
import styles from './AddTodoForm.module.css';

function AddTodoForm() {
  const { addTodo } = useTodos();
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 3) {
      setError('Daj aspon 3 znaky do nazvu prosin');
      return;
    }
    addTodo(title.trim());
    setTitle('');
    setError('');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="title">
          Nove todo:
        </label>
        <input
          type="text"
          id="title"
          value={title}
          className={styles.input}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
          placeholder="Zadaj nazov todo..."
          required
        />
        {error && <p className={styles.error}>{error}</p>}
      </div>
      <button type="submit" className={styles.button}>
        Pridat todo
      </button>
    </form>
  );
}

export default AddTodoForm;
