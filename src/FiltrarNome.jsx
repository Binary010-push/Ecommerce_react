import React, { useEffect, useState } from "react";

function App() {

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json())
            .then(data => setUsers(data))
            .catch(err => console.log("erro", err));
    }, []);



    const filtros = users.filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase())

    )

  return (
        <div className="container py-4">

            {/* CARD CENTRAL */}
            <div className="card shadow p-4 mx-auto" style={{ maxWidth: "900px" }}>

                <h2 className="text-center mb-4">📋 Lista de Usuários</h2>

                {/* INPUT + BOTÃO */}
                <div className="d-flex gap-2 mb-3">
                    <input
                        type="text"
                        placeholder="Pesquisar nome..."
                        className="form-control"
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <button className="btn btn-primary" onClick={(e=>e.target.name)}>
                        Pesquisar
                    </button>
                </div>

                {/* TABELA */}
                <div className="table-responsive">
                    <table className="table table-striped table-hover">

                        <thead className="table-dark">
                            <tr>
                                <th>Nome</th>
                                <th>Telefone</th>
                                <th>Email</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filtros.map(user => (
                                <tr key={user.id}>
                                    <td>{user.name}</td>
                                    <td>{user.phone}</td>
                                    <td>{user.email}</td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>

            </div>
        </div>
    );
}

export default App;