import { useState } from "react";
import LoginUseState from "./components/LoginUseState";
import FetchCategorias from "./components/FetchCategorias";
import SearchLogger from "./components/SearchLogger";
import LanguageDemo, { LanguageProvider } from "./components/LanguageContext";
import CarrinhoCompras from "./components/CarrinhoCompras";
import ButtonSize from "./components/ButtonSize";
import PainelGlicemico from "./components/PainelGlicemico";
import { FatorProvider } from "./components/FatorContext";
import "./styles.css";

function App() {
  const [activeView, setActiveView] = useState("home");

  const renderContent = () => {
    switch (activeView) {
      case "tarefa1":
        return <LoginUseState />;
      case "tarefa2":
        return <FetchCategorias />;
      case "tarefa3":
        return <SearchLogger />;
      case "tarefa4":
        return (
          <LanguageProvider>
            <LanguageDemo />
          </LanguageProvider>
        );
      case "tarefa5":
        return <CarrinhoCompras />;
      case "tarefa6":
        return <ButtonSize />;
      case "projeto":
        return (
          <FatorProvider>
            <PainelGlicemico />
          </FatorProvider>
        );
      default:
        return (
          <div className="section text-center">
            <h1>🎓 TP2 - React Hooks</h1>
            <p style={{ fontSize: "1em", marginBottom: "2em", color: "var(--text-secondary)" }}>
              Desenvolvimento Web com React - INFNET
            </p>

            <div className="card">
              <h2>📚 Tarefas Básicas</h2>
              <p style={{ marginBottom: "1em" }}>Exercícios práticos com hooks do React</p>
              <div className="grid-responsive">
                <button onClick={() => setActiveView("tarefa1")}>
                  <span style={{ 
                    background: '#4338ca', 
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '4px',
                    fontWeight: '600'
                  }}>1</span> Login (useState)
                </button>
                <button onClick={() => setActiveView("tarefa2")}>
                  <span style={{ 
                    background: '#4338ca', 
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '4px',
                    fontWeight: '600'
                  }}>2</span> Categorias (useEffect)
                </button>
                <button onClick={() => setActiveView("tarefa3")}>
                  <span style={{ 
                    background: '#4338ca', 
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '4px',
                    fontWeight: '600'
                  }}>3</span> Search Logger
                </button>
                <button onClick={() => setActiveView("tarefa4")}>
                  <span style={{ 
                    background: '#4338ca', 
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '4px',
                    fontWeight: '600'
                  }}>4</span> Idioma (useContext)
                </button>
                <button onClick={() => setActiveView("tarefa5")}>
                  <span style={{ 
                    background: '#4338ca', 
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '4px',
                    fontWeight: '600'
                  }}>5</span> Carrinho (useReducer)
                </button>
                <button onClick={() => setActiveView("tarefa6")}>
                  <span style={{ 
                    background: '#4338ca', 
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '4px',
                    fontWeight: '600'
                  }}>6</span> Button Size (useRef/useLayoutEffect)
                </button>
              </div>
            </div>

            <div className="card card-project">
              <h2>🩺 Projeto Principal</h2>
              <p style={{ fontSize: "1em", marginBottom: "0.75em" }}>
                Mini Controle Glicêmico para Diabéticos
              </p>
              <p style={{ fontSize: "0.9em", color: "var(--text-muted)", marginBottom: "1.5em" }}>
                Sistema completo utilizando todos os hooks React:<br />
                useState, useEffect, useReducer, useContext, useMemo, useRef e useLayoutEffect
              </p>
              <button
                onClick={() => setActiveView("projeto")}
                style={{ 
                  fontSize: "0.95em", 
                  padding: "0.875rem 1.75rem",
                  background: "#6366f1"
                }}
              >
                🚀 Abrir Painel Glicêmico
              </button>
            </div>

            <div className="card card-info">
              <h3>ℹ️ Sobre o Projeto</h3>
              <p style={{ marginTop: "0.75em" }}>
                Este projeto demonstra o uso de todos os principais hooks do React através de exercícios 
                práticos e um projeto completo de controle glicêmico.
              </p>
              <p style={{ marginTop: "1em", fontWeight: 600, color: "var(--primary-light)", fontSize: "0.95em" }}>
                Hooks implementados:
              </p>
              <ul style={{ textAlign: "left", maxWidth: "700px", margin: "1rem auto 0" }}>
                <li>
                  <strong>useState:</strong> Gerenciamento de estado local
                </li>
                <li>
                  <strong>useEffect:</strong> Efeitos colaterais e ciclo de vida
                </li>
                <li>
                  <strong>useReducer:</strong> Estado complexo com lógica centralizada
                </li>
                <li>
                  <strong>useContext:</strong> Compartilhamento de estado global
                </li>
                <li>
                  <strong>useMemo:</strong> Otimização de cálculos custosos
                </li>
                <li>
                  <strong>useRef:</strong> Referências a elementos DOM
                </li>
                <li>
                  <strong>useLayoutEffect:</strong> Alterações síncronas no DOM
                </li>
              </ul>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="App">
      {activeView !== "home" && (
        <div className="sticky-header">
          <button 
            onClick={() => setActiveView("home")}
            style={{ margin: "0" }}
          >
            ⬅️ Voltar para o Menu Principal
          </button>
        </div>
      )}
      {renderContent()}
    </div>
  );
}

export default App;
