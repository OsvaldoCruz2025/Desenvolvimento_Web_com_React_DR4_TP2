import { createContext, useState, useContext } from "react";

// Criação do contexto
const LanguageContext = createContext();

// Provedor do contexto
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("pt-BR");

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Componente filho que usa o contexto
function ComponenteFilho() {
  const { language } = useContext(LanguageContext);

  return (
    <div className="card">
      <h3>Componente Filho</h3>
      <p>
        Idioma preferido: <strong>{language}</strong>
      </p>
    </div>
  );
}

// Componente principal para demonstração
function LanguageDemo() {
  const { language, setLanguage } = useContext(LanguageContext);

  return (
    <div className="section">
      <h2>Tarefa 4: Preferência de Idioma</h2>
      <div>
        <button onClick={() => setLanguage("pt-BR")}>Português</button>
        <button onClick={() => setLanguage("en-US")}>English</button>
        <button onClick={() => setLanguage("es-ES")}>Español</button>
      </div>
      <ComponenteFilho />
    </div>
  );
}

export { LanguageContext, ComponenteFilho };
export default LanguageDemo;
