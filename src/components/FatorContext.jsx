import { createContext, useReducer } from "react";

// Passo 5: Criação do contexto para os fatores de conversão
export const FatorContext = createContext();

// Passo 2: Reducer para gerenciar FIC e Glicemia Alvo
function fatorReducer(state, action) {
  switch (action.type) {
    case "SET_FIC":
      return {
        ...state,
        fic: action.payload,
      };
    case "SET_ALVO":
      return {
        ...state,
        glicemiaAlvo: action.payload,
      };
    default:
      return state;
  }
}

// Passo 5: Provedor do contexto
export function FatorProvider({ children }) {
  const initialState = {
    fic: 10, // Fator Insulina/Carbo inicial
    glicemiaAlvo: 100, // Glicemia Alvo inicial
  };

  const [state, dispatch] = useReducer(fatorReducer, initialState);

  return (
    <FatorContext.Provider value={{ ...state, dispatch }}>
      {children}
    </FatorContext.Provider>
  );
}
