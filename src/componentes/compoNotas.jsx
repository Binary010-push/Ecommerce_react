import React from "react";

// Recebe name (função adicionar), setTexto e texto do componente pai
function Notas({ name, setTexto, texto }) {
  return (
    <div className="d-flex gap-2 justify-content-center mt-4">
      <input
        type="text"
        className="form-control"
        style={{ maxWidth: "300px" }}
        placeholder="Digite sua nota..."
        value={texto} // Controla o input com o estado do App.js
        onChange={(e) => setTexto(e.target.value)} // Atualiza o estado ao digitar
      />
      <button className="btn btn-primary" onClick={name}>
        Adicionar
      </button>
    </div>
  );
}

export default Notas;