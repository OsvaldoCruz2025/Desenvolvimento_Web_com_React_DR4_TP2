import {
  useState,
  useEffect,
  useMemo,
  useLayoutEffect,
  useRef,
  useContext,
} from "react";
import { FatorContext } from "./FatorContext";

// Passo 5: Componente que exibe os fatores usando useContext
function ExibirFatores() {
  const { fic, glicemiaAlvo } = useContext(FatorContext);

  return (
    <div className="card" style={{ backgroundColor: "#2a2a3a" }}>
      <h3>Fatores de Conversão Atuais</h3>
      <p>
        <strong>FIC (Fator Insulina/Carbo):</strong> {fic}g
      </p>
      <p>
        <strong>Glicemia Alvo:</strong> {glicemiaAlvo} mg/dL
      </p>
      <p style={{ fontSize: "0.85em", color: "#888" }}>
        (Obtido via useContext - sem prop drilling)
      </p>
    </div>
  );
}

function PainelGlicemico() {
  // Passo 1: Estado base com useState
  const [glicemiaAtual, setGlicemiaAtual] = useState(120);
  const [carboidratos, setCarboidratos] = useState(50);

  // Passo 2 e 5: Obtém FIC e Glicemia Alvo do contexto
  const { fic, glicemiaAlvo, dispatch } = useContext(FatorContext);

  // Passo 4: Constante FSI e cálculo da dose corretiva com useMemo
  const FSI = 50; // Fator de Sensibilidade à Insulina

  const doseCorretiva = useMemo(() => {
    const calculo = (glicemiaAtual - glicemiaAlvo) / FSI;
    // Corrige apenas se a glicemia estiver acima do alvo
    return calculo > 0 ? calculo : 0;
  }, [glicemiaAtual, glicemiaAlvo, FSI]);

  // Passo 3: useEffect para monitorar a Glicemia Atual
  useEffect(() => {
    console.log(
      `[Monitoramento] Glicemia alterada para: ${glicemiaAtual} mg/dL`,
    );

    if (glicemiaAtual < 70) {
      console.log("ALERTA: Hipoglicemia. Favor consumir carboidratos!");
    }
  }, [glicemiaAtual]);

  // Passo 2: Função para ajuste rápido
  const ajusteRapido = () => {
    dispatch({ type: "SET_FIC", payload: 8 });
    dispatch({ type: "SET_ALVO", payload: 90 });
  };

  // Passo 6: Cálculo da dose total (bolus)
  const doseRefeicao = carboidratos / fic;
  const doseTotal = doseRefeicao + doseCorretiva;

  // Passo 6: useRef e useLayoutEffect para ajuste visual do card
  const cardRef = useRef(null);

  useLayoutEffect(() => {
    if (cardRef.current) {
      if (doseTotal > 15) {
        // Altera a borda para vermelho e aumenta espessura
        cardRef.current.style.borderColor = "red";
        cardRef.current.style.borderWidth = "4px";
      } else {
        // Reseta para o padrão
        cardRef.current.style.borderColor = "#646cff";
        cardRef.current.style.borderWidth = "1px";
      }
    }
  }, [doseTotal]);

  return (
    <div className="section" style={{ maxWidth: "800px", margin: "2em auto" }}>
      <h1 style={{ textAlign: "center", color: "#646cff" }}>
        🩺 Mini Controle Glicêmico para Diabéticos
      </h1>

      {/* Passo 1: Campos de entrada para dados do usuário */}
      <div className="card">
        <h2>📊 Dados Atuais</h2>
        <div className="input-group">
          <label htmlFor="glicemia">Glicemia Atual (mg/dL):</label>
          <input
            type="number"
            id="glicemia"
            value={glicemiaAtual}
            onChange={(e) => setGlicemiaAtual(Number(e.target.value))}
            min="0"
          />
        </div>
        <div className="input-group">
          <label htmlFor="carboidratos">Carboidratos da Refeição (g):</label>
          <input
            type="number"
            id="carboidratos"
            value={carboidratos}
            onChange={(e) => setCarboidratos(Number(e.target.value))}
            min="0"
          />
        </div>
      </div>

      {/* Passo 2: Controle dos fatores de conversão com useReducer */}
      <div className="card">
        <h2>⚙️ Fatores de Conversão</h2>
        <div className="input-group">
          <label htmlFor="fic">FIC - Fator Insulina/Carbo (g):</label>
          <input
            type="number"
            id="fic"
            value={fic}
            onChange={(e) =>
              dispatch({ type: "SET_FIC", payload: Number(e.target.value) })
            }
            min="1"
          />
          <small style={{ color: "#888" }}>
            Unidades de carboidrato por 1 unidade de insulina
          </small>
        </div>
        <div className="input-group">
          <label htmlFor="alvo">Glicemia Alvo (mg/dL):</label>
          <input
            type="number"
            id="alvo"
            value={glicemiaAlvo}
            onChange={(e) =>
              dispatch({ type: "SET_ALVO", payload: Number(e.target.value) })
            }
            min="1"
          />
        </div>
        <button onClick={ajusteRapido}>
          🎯 Ajuste Rápido (FIC: 8, Alvo: 90)
        </button>
      </div>

      {/* Passo 5: Componente que usa useContext */}
      <ExibirFatores />

      {/* Passo 4: Exibição da dose corretiva (useMemo) */}
      <div className="card">
        <h2>💉 Cálculos de Insulina</h2>
        <div style={{ display: "grid", gap: "1em" }}>
          <div>
            <strong>Dose da Refeição:</strong>
            <p style={{ fontSize: "1.2em", margin: "0.5em 0" }}>
              {carboidratos}g ÷ {fic} ={" "}
              <strong>{doseRefeicao.toFixed(2)}u</strong>
            </p>
          </div>
          <div>
            <strong>Dose Corretiva (useMemo):</strong>
            <p style={{ fontSize: "1.2em", margin: "0.5em 0" }}>
              ({glicemiaAtual} - {glicemiaAlvo}) ÷ {FSI} ={" "}
              <strong>{doseCorretiva.toFixed(2)}u</strong>
            </p>
            {doseCorretiva === 0 && (
              <small style={{ color: "#888" }}>
                (Sem correção necessária - glicemia no alvo ou abaixo)
              </small>
            )}
          </div>
        </div>
      </div>

      {/* Passo 6: Card da dose total com useLayoutEffect */}
      <div
        ref={cardRef}
        className="card"
        style={{
          transition: "border-color 0.3s, border-width 0.3s",
          backgroundColor: doseTotal > 15 ? "#3a2020" : undefined,
        }}
      >
        <h2>🎯 Dose Total (Bolus)</h2>
        <p style={{ fontSize: "2em", textAlign: "center", margin: "0.5em 0" }}>
          <strong>{doseTotal.toFixed(2)}u</strong>
        </p>
        <p style={{ textAlign: "center", fontSize: "0.9em", color: "#aaa" }}>
          Dose Refeição + Dose Corretiva
        </p>
        {doseTotal > 15 && (
          <div
            style={{
              marginTop: "1em",
              padding: "1em",
              backgroundColor: "#4a1010",
              borderRadius: "4px",
              border: "1px solid red",
            }}
          >
            <strong>⚠️ ATENÇÃO:</strong> Dose elevada detectada!
            <br />
            <small>
              (useLayoutEffect aplicado - borda vermelha sem flicker)
            </small>
          </div>
        )}
      </div>

      {/* Passo 3: Indicador de monitoramento */}
      <div className="card" style={{ fontSize: "0.85em", color: "#888" }}>
        <h3>📋 Monitoramento Ativo</h3>
        <p>
          ✓ useEffect monitora mudanças na glicemia atual
          <br />
          ✓ Alertas de hipoglicemia (&lt; 70 mg/dL) no console
          <br />✓ Abra o console do navegador para ver os logs
        </p>
        {glicemiaAtual < 70 && (
          <div
            style={{
              marginTop: "1em",
              padding: "1em",
              backgroundColor: "#4a3010",
              borderRadius: "4px",
              border: "2px solid orange",
            }}
          >
            <strong>🚨 ALERTA DE HIPOGLICEMIA!</strong>
            <br />
            Glicemia abaixo de 70 mg/dL. Consumir carboidratos imediatamente!
          </div>
        )}
      </div>

      {/* Legenda dos hooks utilizados */}
      <div
        className="card"
        style={{ fontSize: "0.85em", backgroundColor: "#1a1a2e" }}
      >
        <h3>🔧 Hooks React Utilizados</h3>
        <ul style={{ lineHeight: "1.8" }}>
          <li>
            <strong>useState:</strong> Glicemia Atual e Carboidratos (Passo 1)
          </li>
          <li>
            <strong>useReducer:</strong> Fatores de conversão FIC e Glicemia
            Alvo (Passo 2)
          </li>
          <li>
            <strong>useEffect:</strong> Monitoramento e alertas de glicemia
            (Passo 3)
          </li>
          <li>
            <strong>useMemo:</strong> Cálculo otimizado da dose corretiva (Passo
            4)
          </li>
          <li>
            <strong>useContext:</strong> Compartilhamento de fatores sem prop
            drilling (Passo 5)
          </li>
          <li>
            <strong>useLayoutEffect + useRef:</strong> Ajuste visual síncrono do
            card (Passo 6)
          </li>
        </ul>
      </div>
    </div>
  );
}

export default PainelGlicemico;
export { ExibirFatores };
