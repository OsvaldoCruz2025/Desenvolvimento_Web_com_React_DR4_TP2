import { useState, useRef, useLayoutEffect } from "react";

function ButtonSize() {
  const [width, setWidth] = useState(0);
  const buttonRef = useRef(null);

  useLayoutEffect(() => {
    // useLayoutEffect executa sincronamente após todas as mutações DOM
    // mas antes do navegador pintar, evitando flicker
    if (buttonRef.current) {
      const buttonWidth = buttonRef.current.offsetWidth;
      setWidth(buttonWidth);
    }
  }, []); // Executa apenas na montagem

  return (
    <div className="section">
      <h2>Tarefa 6: Medição de Largura do Botão</h2>
      <button ref={buttonRef} style={{ padding: "1em 2em" }}>
        Clique Aqui
      </button>
      <p style={{ marginTop: "1em" }}>
        <strong>Largura do botão:</strong> {width}px
      </p>
      <p style={{ fontSize: "0.85em", color: "#666" }}>
        A largura é medida com useLayoutEffect, garantindo que o valor seja
        exibido imediatamente sem flicker visual.
      </p>
    </div>
  );
}

export default ButtonSize;
