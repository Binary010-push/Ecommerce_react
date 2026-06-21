import React, { useState } from "react";
import Stocks from './componentes/stockPesquisar';
import dados from "./Dados";

export default function App() {
  const [textos, setTextos] = useState("");
  const [preco, setPreco] = useState("");
  const [origem, setOrigem] = useState("");
  const [data, setData] = useState("");

  const [listas, setListas] = useState(dados);

  function Adicionar() {
    if (!textos.trim() || !preco.trim() || !origem.trim() || !data.trim()) return;

    setListas([
      ...listas,
      {
        id: Date.now(),
        Produtos: textos,
        Preco: preco,
        Origem: origem,
        Data: data,
      },
    ]);

    setTextos("");
    setPreco("");
    setOrigem("");
    setData("");
  }

  function Remover(idDoItem) {
    const listaAtualizada = listas.filter((item) => item.id !== idDoItem);
    setListas(listaAtualizada);
  }

  return (
    <div className="bg-secondary min-vh-100 p-4">
      {/* 1. O formulário é chamado APENAS uma vez aqui */}
      <Stocks
        name={Adicionar}
        texto={textos} setTexto={setTextos}
        preco={preco} setPreco={setPreco}
        origem={origem} setOrigem={setOrigem}
        data={data} setData={setData}
      />

      {/* Tabela responsiva ajustável */}
      <div className="mx-auto mt-4 w-100" style={{ maxWidth: "800px" }}>
        <div className="table-responsive shadow-sm rounded">
          <table className="table table-hover table-info table-striped table-bordered align-middle m-0">
            <thead>
              <tr>
                <th>Produtos</th>
                <th>Preços</th>
                <th>Origem</th>
                <th>Data</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {listas.map((item) => (
                <tr key={item.id}>
                  <td>{item.Produtos}</td>
                  <td>{item.Preco}</td>
                  <td>{item.Origem}</td>
                  <td className="text-nowrap">{item.Data}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => Remover(item.id)}>
                      Remover
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}