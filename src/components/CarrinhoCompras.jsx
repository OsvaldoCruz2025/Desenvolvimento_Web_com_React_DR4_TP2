import { useReducer } from "react";

// Reducer function
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM":
      return {
        ...state,
        items: [...state.items, action.payload],
        total: state.total + action.payload.price,
      };
    case "APPLY_DISCOUNT":
      return {
        ...state,
        discount: action.payload,
        total: state.total * (1 - action.payload / 100),
      };
    default:
      return state;
  }
}

function CarrinhoCompras() {
  const initialState = {
    items: [],
    total: 0,
    discount: 0,
  };

  const [cart, dispatch] = useReducer(cartReducer, initialState);

  const addItem = (name, price) => {
    dispatch({
      type: "ADD_ITEM",
      payload: { name, price, id: Date.now() },
    });
  };

  const applyDiscount = (percentage) => {
    dispatch({
      type: "APPLY_DISCOUNT",
      payload: percentage,
    });
  };

  return (
    <div className="section">
      <h2>Tarefa 5: Carrinho de Compras</h2>
      <div>
        <button onClick={() => addItem("Produto A", 50)}>
          Adicionar Produto A (R$ 50)
        </button>
        <button onClick={() => addItem("Produto B", 100)}>
          Adicionar Produto B (R$ 100)
        </button>
        <button onClick={() => addItem("Produto C", 75)}>
          Adicionar Produto C (R$ 75)
        </button>
      </div>
      <div style={{ marginTop: "1em" }}>
        <button onClick={() => applyDiscount(10)}>
          Aplicar 10% de Desconto
        </button>
        <button onClick={() => applyDiscount(20)}>
          Aplicar 20% de Desconto
        </button>
      </div>
      <div className="card">
        <h3>Itens no Carrinho:</h3>
        {cart.items.length === 0 ? (
          <p>Carrinho vazio</p>
        ) : (
          <ul>
            {cart.items.map((item) => (
              <li key={item.id}>
                {item.name} - R$ {item.price.toFixed(2)}
              </li>
            ))}
          </ul>
        )}
        <p>
          <strong>Desconto:</strong> {cart.discount}%
        </p>
        <p>
          <strong>Total:</strong> R$ {cart.total.toFixed(2)}
        </p>
      </div>
    </div>
  );
}

export default CarrinhoCompras;
