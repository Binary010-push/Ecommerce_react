import React, { useState } from "react";

function App() {

    const [usuario, setNome] = useState({

        Nome: 'Ronivaldo Montenegro',
        Idade: 20
    })

    function AlterarNome() {

        setNome({

            ...usuario, 
            Nome: "David Monteiro",
            Idade: 25
        })
    }


    return (

        <div>
            <h1>Nome: {usuario.Nome}</h1>
            <p>Idade: {usuario.Idade} anos</p>

            <button onClick={AlterarNome}>Alterar nome e idade</button>


        </div>
    )


}

export default App;