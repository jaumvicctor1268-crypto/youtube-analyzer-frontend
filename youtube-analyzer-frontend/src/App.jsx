import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export default function App() {
  const [query, setQuery] = useState("oração poderosa");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  async function analyze() {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`${API_URL}/analyze?q=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error("Erro ao buscar dados");
      const json = await res.json();
      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>YouTube Channel Analyzer</h1>

      <div className="search">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Digite o nicho (ex: oração poderosa)"
        />
        <button onClick={analyze} disabled={loading}>
          {loading ? "Analisando..." : "Analisar"}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {data && (
        <>
          <h2>Canais encontrados</h2>
          {data.channels.map((ch, i) => (
            <div key={i} className="card">
              <h3>{ch.name}</h3>
              <p>Inscritos: {ch.subscribers}</p>
              <a href={ch.url} target="_blank">Ver canal</a>

              <h4>Vídeos</h4>
              <ul>
                {ch.videos.map((v, j) => (
                  <li key={j}>
                    <strong>{v.title}</strong><br/>
                    SEO Score: {v.seoScore}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <h2>Títulos Otimizados (IA)</h2>
          <ul>
            {data.analysis.seoOptimizedTitles.map((t, i) => (
              <li key={i}>
                <strong>{t.title}</strong> — SEO {t.seoScore}
                <p>{t.reason}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
