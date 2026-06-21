import React, { useEffect, useState } from "react";

function App() {

    const [Users, setUsers] = useState([])

    useEffect(() => {

        fetch('https://jsonplaceholder.typicode.com/users')
            .then(respo => respo.json())
            .then(data => setUsers(data))
            .catch(error => console.log('erro', error))

    }, [])

    return (

        <div>
         {
            Users.map(user=>{
               return  <h1>{user.name}</h1>
            })
         }
        </div>
    )


}

export default App;