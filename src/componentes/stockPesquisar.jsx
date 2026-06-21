import React from "react";

export default function App(
    {name, 
    texto, setTexto,
    preco, setPreco,
    origem, setOrigem,
    data, setData
}) {

    return (

        <div className=" d-flex row justify-content-center">
            <div className="col col-md-6 gap-2 d-flex flex-column">
                <h1>Listas de Stocks</h1>
                <input type="text" className="form-control" 
                onChange={(te)=>{setTexto(te.target.value)}}  placeholder="texto"/>
                <input type="text" className="form-control" 
                onChange={(te)=>{setPreco(te.target.value)}} placeholder="preco"/>
                <input type="text" className="form-control" 
                onChange={(te)=>{setOrigem(te.target.value)}} placeholder="origem"/>
                <input type="text" className="form-control" 
                onChange={(te)=>{setData(te.target.value)}} placeholder="data" />
                <div>
                    <button className="btn btn-outline-dark" onClick={name}>
                        Adicionar
                    </button>
                </div>
            </div>
        </div>
    )

}