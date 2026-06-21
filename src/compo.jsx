import React from "react";

export default function App(){

    const user = {

        Name: 'Ronivaaldo Montenegro',
        imaUrl: 'https://www.ligaportal.at/2-liga/images/2022-2023/Blau_Weiss_Linz/Fruehjahrs-Rd/torjubel-ronivaldo-19-03-23-harry-dostal.jpg' ,
        imageSize: 90
    }
    return(

        <>
          
          <h1>{user.Name}</h1>
          <img src= {user.imaUrl} alt="" 
          style={{
            width: user.imageSize
          }}/>
        </>
    )
}