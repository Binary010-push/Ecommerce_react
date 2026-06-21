import React, { useState } from "react";

function App() {

  const [valor, setValor] = useState(0)

  function incrementar() {

    setValor(valor + 1)
  }

  const estilo = {

    display: "flex"
  }
  return (

    <div>
      <div>
        <div className="valor">
          <h1>Hooks</h1>
          <h3>Acrescentar</h3>
          <p>{valor}</p>

          <div className="">
            <button className="botao" onClick={incrementar}>Incrementar</button>
          </div>
        </div>
      </div>
    </div>
  )
}


export default App