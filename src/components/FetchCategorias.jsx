import { useState, useEffect } from "react";

function FetchCategorias() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simula uma chamada de API buscando o arquivo do diretório /public
    const carregarCategorias = async () => {
      try {
        const response = await fetch("/categorias.json");
        const data = await response.json();
        setCategorias(data.categorias);
      } catch (error) {
        console.error("Erro ao carregar categorias:", error);
      } finally {
        setLoading(false);
      }
    };

    carregarCategorias();
  }, []); // Array de dependências vazio - executa apenas na montagem

  return (
    <div className="section">
      <h2>Tarefa 2: Lista de Categorias de Produtos</h2>
      {loading ? (
        <p>Carregando categorias...</p>
      ) : (
        <ul>
          {categorias.map((categoria, index) => (
            <li key={index}>{categoria}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FetchCategorias;
