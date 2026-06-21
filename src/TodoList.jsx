import React, { useEffect, useState } from "react";

function App() {

    const [tarefa, setTarefa] = useState('')
    const [tarefas, setTarefas] = useState([])

    const [textoEditar, setEditarTexto] = useState("")
    const [textoSalvar, setTextoSalvar] = useState()

    useEffect(()=>{

    localStorage.setItem('tarefas',

        JSON.stringify(tarefas)
    )
    
    }, [tarefas])

    function Adicionar() {

        setTarefas([
            ...tarefas, {
                id: Date.now(),
                Texto: tarefa,
                Concluida: false
            }
        ])
        
        setTarefa("")

    }

    function remover(id) {

        const novalista = tarefas.filter(item => (

            item.id !== id

        ))

        setTarefas(novalista)
    }
    function MARCARtAREFAS(id){

        const novaTarefa = tarefas.map((item, index)=>{

            if(item.id === id){

                return{
                    ...item, 
                    Concluida: !item.Concluida
                }

                }
            return item
        })

        setTarefas(novaTarefa)
    }

    const concluir = tarefas.filter(item=>(
        item.Concluida
    )).length


    function Editar(id){

        setEditarTexto(id.id)
        setTextoSalvar(id.Texto)
    }

    function Salvar(id){

       const novaListas = tarefas.map((item, index)=>{

        if(item.id === id){

            return{
                ...item,
                Texto: textoSalvar
            }
        }
       })

        setTarefas(novaListas)
        setEditarTexto(null)
        setTextoSalvar('')

    }


    return (
        <div >
            <div className="row">
                <div className="container bg-warning d-flex justify-content-center col col-md-6  rounded-5 mt-4">
                    <h1>TodoList Pro</h1>
                </div>
            </div>

            <div className="row  justify-content-center mt-4">
                <div className=" d-flex col col-md-4 gap-3">
                    <input type="text" className="form-control"
                        onChange={(te) => { setTarefa(te.target.value) }} />
                    <div>
                        <button className="btn btn-outline-warning"
                            onClick={Adicionar}>
                            Adicionar
                        </button>
                    </div>
                </div>
            </div>

            {tarefas.map((item, index) => {
                return (
                    <div>
                        <div key={item.id} style={{textDecoration: item.Concluida ? "line-through" : "none"}}>
                            {item.Texto}
                            <button
                            onClick={()=>{remover(item.id)}}>Remover</button>
                            <button  onClick={()=>{MARCARtAREFAS(item.id)}}>Concluir</button>
                            <input type="text" 
                            onChange={(te)=>setTextoSalvar(te.target.value)}/>
                            <button
                            onClick={()=>Salvar(item.id)}>Editar</button>
                        </div>
                    </div>
                )
            })}

            <p>Concluidas:{concluir}</p>
            <p>Total:{tarefas.length}</p>
        </div>
    )

}




export default App;