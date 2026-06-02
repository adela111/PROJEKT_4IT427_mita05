import { Link } from 'react-router-dom';
import styles from './HomePage.module.css';

function HomePage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Ahoj v mojej Todo aplikacii</h1>
      <p className={styles.description}>
        Toto je moj semestralny projekt z predmetu 4IT427 –
        Zaklady Reactu. Je to velmi jednoducha todo appka, vyuzivajuca vsetky najzakladnejsie prvky reactu podla zadania.
      </p>
      <Link to="/todos" className={styles.cta}>
        Zobrazit todos →
      </Link>
    </div>
  );
}

export default HomePage;
