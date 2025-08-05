import React from 'react';
import styles from './App.module.scss';
import BenefitsCard from './components/BenefitCard';
// import Chart from './components/Chart';
// import Dropdown from './components/Dropdown';

function App() {
  return (
    <div className={styles.app}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1>Dashboard</h1>
        </header>

        <section className={styles.filters}>
          test
        </section>

        <section className={styles.charts}>
          <div className={styles.chartItem}>
            <h3>Chart Title 1</h3>
            {/* <Chart /> */}
          </div>
          <div className={styles.chartItem}>
            <h3>Chart Title 2</h3>
            {/* <Chart /> */}
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
