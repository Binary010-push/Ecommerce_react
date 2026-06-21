import React from  'react'
import reactDom from 'react-dom/client'
import AppHooks from './App'
// import './App.css'

import './Css.css'
import AlterarNome from './Nome'
import './FILTER.css'
import Albar from './effect';

import Stock from './stock'

// import './Css.css'
import Timer from './timer'
import Filter from "./FiltrarNome"
import 'bootstrap/dist/css/bootstrap.min.css';

import Weather from "./wheather"
import ToodList2 from './TodoList'
import Na from './compo'
import Notas  from './notas'
import Login from  './'

const root = document.querySelector('#root')
reactDom.createRoot(root).render(

  
    <>
        <Stock />
    </>
)