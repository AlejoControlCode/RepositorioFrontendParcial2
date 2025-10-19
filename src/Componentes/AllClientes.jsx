import { useEffect,useState  } from 'react'

function AllClientes(){

    const [clientes, setClientes] = useState([])


    const TraerClientes = async ()=>{

        fetch('http://localhost:3000/users')
        .then(res => res.json())
        .then(data => setClientes(data.usuario))
        .catch(error => console.log(error))
    }


    useEffect(()=>{
        TraerClientes()
    },[])

    return( 
        <div className="container mt-4">
        <h2 className="text-center mb-4">Lista de Clientes</h2>

        <section className="row">
            {clientes.length > 0 ? (
            clientes.map((User) => (
                <div key={User.id} className="col-md-4 mb-4">
                    <div className="card h-100 shadow-sm">
                        <img
                        src={User.photoUrl}
                        alt={User.nombre}
                        className="card-img-top"
                        style={{ height: "200px", objectFit: "cover" }}
                        />
                        <div className="card-body">
                        <h5 className="card-title text-primary">
                            Información de {User.name}
                        </h5>
                        <p className="card-text mb-1">
                            <strong>Correo:</strong> {User.email}
                        </p>
                        <p className="card-text mb-1">
                            <strong>Teléfono:</strong> {User.phone}
                        </p>
                        <p className="card-text mb-1">
                            <strong>Edad:</strong> {User.age}
                        </p>
                        <p className="card-text">
                            <strong>Dirección:</strong> {User.address}
                        </p>
                        </div>
                    </div>
                </div>
            ))
            ) : (
            <div className="col-12 text-center">
                <p className="text-muted">No hay clientes registrados.</p>
            </div>
            )}
        </section>
        </div>


    )
}

export default AllClientes