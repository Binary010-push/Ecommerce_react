import React, { useEffect, useState }   from "react";

function App(){

    const [tempo, setTempo] = useState(0)



    useEffect(()=>{

         setInterval(() => {
            
            setTempo( t => t + 1)


        }, 1000);


    }, [])

    return(

        <div>
            <h1 className=" bg-primary">Tempo</h1>
            <p>{tempo}</p>
            <h1>{tempo}</h1>
        </div>
    )
}


export default App;