import { useState } from 'react'
import './App.css'

 
import AllClientes from './Componentes/AllClientes.jsx'
import BusquedaPorCriterio from './Componentes/BusquedaPorCriterio.jsx';
import CrearCliente from './Componentes/CrearCliente.jsx';

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";


function App() {

  const [contenido, setContenido] = useState(<h1>Parcial 2 servicios WEB</h1>)
  const MenuNav = (opcion)=>{
    switch (opcion) {
      case 'AllClientes':
        setContenido(<AllClientes/>)
        break
      case 'BusquedaPorCriterio':
        setContenido(<BusquedaPorCriterio/>)
        break
      case 'CrearCliente':
        setContenido(<CrearCliente/>)
        break
      default:
        setContenido(<h1>Debe seleccionar una opcion</h1>)
      
    }

  }




  return (
 <div className="container-fluid vh-100">
      <div className="row h-100">
        {/* Sidebar */}
        <div className="col-3 col-md-2 bg-dark text-white p-3">
          <h4 className="text-center mb-4 ">Parcial <rm/>Web Service <rm/></h4>
          <ul className="nav flex-column  position-fixed">
            <li className="nav-item mb-2">
              <button
                className="btn btn-outline-light w-100"
                onClick={() => MenuNav("AllClientes")}
              >
                Listar Clientes
              </button>
            </li>
            <li className="nav-item mb-2">
              <button
                className="btn btn-outline-light w-100"
                onClick={() => MenuNav("BusquedaPorCriterio")}
              >
                Busqueda Cliente
              </button>
            </li>
            <li className="nav-item mb-2">
              <button
                className="btn btn-outline-light w-100"
                onClick={() => MenuNav("CrearCliente")}
              >
                Crear Cliente
              </button>
            </li>


          </ul>
        </div>

        {/* Contenido principal */}
        <div className="col-9 col-md-10 p-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <div>{contenido}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
     
  )
}

export default App
