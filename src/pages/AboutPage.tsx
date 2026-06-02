import styles from './AboutPage.module.css';
function AboutPage() {
  return (
    <div className={styles.page}>
      <h1>O projekte</h1>
      <p>
        Tato aplikacia bola vytvorena ako projekt mimosemestralneho kurzu <strong>4IT427 – Zaklady
        Reactu</strong> na VSE.
      </p>

      <h2>Pouzite technologie</h2>
      <ul>
        <li>React 19 + TypeScript</li>
        <li>React Router v7 (klientske rutovanie)</li>
        <li>Context API (sprava stavu)</li>
        <li>CSS Modules (stylovanie)</li>
        <li>Vitest + React Testing Library (testovanie)</li>
        <li>JSONPlaceholder API (data na vyplnenie todociek)</li>
      </ul>
      <h2>Pouzite React koncepty</h2>
      <ul>
        <li>
          <strong>useState</strong> – lokalny stav komponent (formular a filter)
        </li>
        <li>
          <strong>useEffect</strong> – nacitanie dat z API a aktualizacia stranky
        </li>
        <li>
          <strong>useContext</strong> – pristup ku zdielanym stavom bez prop drillingu        </li>
        <li>
          <strong>useTodos (vlastny hook)</strong> – zapuzdrenie logiky todociek
        </li>
      </ul>

      <h2>Autor:</h2>
      <p>Adela Mitrova, LS 2025/2026.</p>
    </div>
  );
}
export default AboutPage;
