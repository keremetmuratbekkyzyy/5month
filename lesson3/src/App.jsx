import React from 'react';
import Header from './components/Header';
import { useThemeStore } from './store/useThemeStore';

function App() {
  const theme = useThemeStore((state) => state.theme);

  return (
    <div className={`app ${theme}`}>
      <Header />
      <main className="main">
        <section className="intro">
          <h1>Мои курсы</h1>
        </section>
        <section className="cards">
          <div className="card">
            <span className="tag">01 / Основы</span>
            <h2>HTML and CSS</h2>
            <p>Создание и оформление веб-страниц.</p>
          </div>
          <div className="card">
            <span className="tag">02 / JavaScript</span>
            <h2>JavaScript</h2>
            <p>Добавление логики и интерактивности на сайт.</p>
          </div>
          <div className="card">
            <span className="tag">03 / React</span>
            <h2>React</h2>
            <p>Создание компонентов и работа с состоянием.</p>
          </div>
        </section>
      </main>
      <footer className="footer">© 2026 My Study in GEEKS</footer>
    </div>
  );
}

export default App;
