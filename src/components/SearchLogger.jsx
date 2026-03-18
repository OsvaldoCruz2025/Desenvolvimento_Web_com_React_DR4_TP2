import { useState, useEffect, useRef } from "react";

function SearchLogger() {
  const [query, setQuery] = useState("");
  const isFirstRender = useRef(true);

  useEffect(() => {
    // Não loga na primeira renderização
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    // Loga somente quando query mudar após a primeira renderização
    console.log("[SearchLogger] Termo de busca alterado para:", query);
  }, [query]); // Dependência: query

  return (
    <div className="section">
      <h2>Tarefa 3: Widget de Busca com Logger</h2>
      <div className="input-group">
        <label htmlFor="search">Buscar:</label>
        <input
          type="text"
          id="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Digite para buscar..."
        />
      </div>
      <p style={{ fontSize: "0.9em", color: "#888" }}>
        Termo atual: {query || "(vazio)"}
      </p>
      <p style={{ fontSize: "0.85em", color: "#666" }}>
        Abra o console para ver as mensagens quando o termo de busca for
        alterado.
      </p>
    </div>
  );
}

export default SearchLogger;
