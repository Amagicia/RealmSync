import { useEffect, useState } from "react";
import "./App.css";

function useMediaQuery(query: string) {
  const [value, setValue] = useState(false);

  useEffect(() => {
    const result = window.matchMedia(query);

    const onChange = (event: MediaQueryListEvent) => {
      setValue(event.matches);
    };

    setValue(result.matches);
    result.addEventListener("change", onChange);

    return () => {
      result.removeEventListener("change", onChange);
    };
  }, [query]);

  return value;
}

function App() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isTablet = useMediaQuery("(min-width: 769px) and (max-width: 1024px)");

  return (
    <div className="dashboard">
      {!isMobile && (
        <aside className={isTablet ? "sidebar compact" : "sidebar"}>
          <h2>{isTablet ? "A" : "Dashboard"}</h2>
          <nav>
            <p>Home</p>
            <p>Projects</p>
            <p>Settings</p>
          </nav>
        </aside>
      )}

      <main className="content">
        <header>
          <h1>Dashboard</h1>
          {isMobile && <button>☰</button>}
        </header>

        <section className="cards">
          <article className="card">Users: 120</article>
          <article className="card">Projects: 24</article>
          <article className="card">Revenue: $500</article>
        </section>

        <p>
          Current layout:{" "}
          {isMobile ? "Mobile" : isTablet ? "Tablet" : "Desktop"}
        </p>
      </main>
    </div>
  );
}

export default App;
