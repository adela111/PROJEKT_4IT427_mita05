import { Route, Routes, NavLink, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TodosPage from './pages/TodosPage';

import AboutPage from './pages/AboutPage';
import styles from './App.module.css';

function App() {
  return (
    <div>
      <nav className={styles.nav}>
        <NavLink
          to="/" end
          className={({ isActive }) => (isActive ? styles.active : styles.link)}>
          Domov
        </NavLink>
        <NavLink
          to="/todos"
          className={({ isActive }) => (isActive ? styles.active : styles.link)}>
          Todos
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? styles.active : styles.link)}>
          O projekte
        </NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/todos" element={<TodosPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;
