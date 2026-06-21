import React, { use, useEffect, useState } from "react";
import Notas from "./componentes/compoNotas";
import { FaTrash, FaCheck, FaEdit } from "react-icons/fa"; 

function App() {
  const [texto, setTexto] = useState("");

  const [texto1, setTexto1] = useState()
  const [textoSalvar, setTextoSalvar] = useState()
  // Inicializa a lista direto com o que está salvo no  de forma segura

  const [textos, setTextos] = useState(() => {
    const salvas = localStorage.getItem('textos');
    return salvas ? JSON.parse(salvas) : [];
  });

  // Salva no automaticamente sempre que a lista de textos mudar
  useEffect(() => {
    localStorage.setItem('textos', JSON.stringify(textos));
  }, [textos]);

  function adicionar() {
    if (!texto.trim()) return;
    setTextos([...textos, { 
      id: Date.now(), 
      Texto: texto, Concluido: false }]);

    setTexto("");
  }

  function remover(id) {
    const novaLista = textos.filter(item => item.id !== id);
    setTextos(novaLista);
  }

  function Concluido(id) {
    const novaLista = textos.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          Concluido: !item.Concluido
        };
      }
      return item; // 1. Retorna os itens que não foram clicados sem alteração
    });

    setTextos(novaLista); // 2. Atualiza o estado para refletir as mudanças na tela
  }


  const tarefaconcluidas = textos.filter(item=> item.Concluido).length


  function Editar(id){
          
    setTexto1(id.id)
    setTextoSalvar(id.Texto)
  }

  function Salvar(id){
          
    const novaLista = textos.map((item)=>{

         if(item.id==id){
           
          return{
            ...item, 
            Texto: textoSalvar
          }
         }
         return item
    })

    setTextos(novaLista)
    setTexto1(null)
    setTexto('')
  }
  return (

    <div className="container text-center mt-5">
      <Notas name={adicionar} setTexto={setTexto} texto={texto} />
      <div>
        <p>Tarefas Concluidas: {tarefaconcluidas}</p>
        <p>Total de tarefas: {textos.length}</p>
      </div>
      {textos.map((item) => {
        return (
          <div key={item.id} className="card my-3 p-3 mx-auto" style={{ maxWidth: "500px" }}>
            <div className="d-flex align-items-center justify-content-between gap-2">
              
              {/* O estilo de riscado 'line-through' fica melhor direto na tag <p> */}
              <p 
                className="m-0 text-start flex-grow-1" 
                style={{ textDecoration: item.Concluido ? "line-through" : "none", opacity: item.Concluido ? 0.5 : 1 }}
              >
                {item.Texto}
              </p>
              
              {/* Botão Concluir */}
              <button 
                className={`btn ${item.Concluido ? 'btn-success' : 'btn-outline-success'} d-flex align-items-center gap-1`} 
                onClick={() => Concluido(item.id)}
              >
                <FaCheck />
              </button>

              {/* Botão Editar */}
              <button className="btn btn-outline-warning d-flex align-items-center gap-1" onClick={()=>{Salvar(item.id)}}>
                <FaEdit />
              </button>

              {/* Botão Remover */}
              <button className="btn btn-outline-danger d-flex align-items-center gap-1" onClick={() => remover(item.id)}>
                <FaTrash />
              </button>

            </div>
          </div>
        );
        
      })}
    </div>
  );
}

export default App;