import { useState } from "react";

function LoginUseState() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login:", formData);
  };

  return (
    <div className="section">
      <h2>Tarefa 1: Formulário de Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="username">Nome de Usuário:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Digite seu usuário"
          />
        </div>
        <div className="input-group">
          <label htmlFor="password">Senha:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Digite sua senha"
          />
        </div>
        <button type="submit">Entrar</button>
      </form>
      <div style={{ marginTop: "1em", fontSize: "0.9em", color: "#888" }}>
        <p>Username: {formData.username}</p>
        <p>
          Password:{" "}
          {formData.password ? "•".repeat(formData.password.length) : ""}
        </p>
      </div>
    </div>
  );
}

export default LoginUseState;
