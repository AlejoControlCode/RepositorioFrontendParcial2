import { useState } from "react";

function BuscarCliente() {
  const [id, setId] = useState("");
  const [cliente, setCliente] = useState(null);

  const BuscarCliente = async () => {
    try {
      const res = await fetch(`http://localhost:3000/users/${id}`);
      const data = await res.json();
      setCliente(data.usuario);
      setId("");
    } catch (error) {
      alert("Error al buscar cliente:", error);
    }
  };

return (
  <div className="container mt-5">
    <h2 className="text-center mb-4">Buscar Cliente</h2>

    <div className="d-flex justify-content-center mb-4">
      <input
        id="InputBuscarCliente"
        type="text"
        className="form-control w-25 me-2"
        placeholder="ID del cliente"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <button className="btn btn-dark" onClick={BuscarCliente}>
        Buscar
      </button>
    </div>

    {cliente && (
      <div className="d-flex justify-content-center">
        <div key={cliente.id} className="card shadow-sm" style={{ width: "22rem" }}>
          <img
            src={cliente.photoUrl}
            alt={cliente.name}
            className="card-img-top"
            style={{ height: "200px", objectFit: "cover" }}
          />
          <div className="card-body">
            <h5 className="card-title text-primary">
              Información de {cliente.name}
            </h5>
            <p className="card-text mb-1">
              <strong>Correo:</strong> {cliente.email}
            </p>
            <p className="card-text mb-1">
              <strong>Teléfono:</strong> {cliente.phone}
            </p>
            <p className="card-text mb-1">
              <strong>Edad:</strong> {cliente.age}
            </p>
            {cliente.address && (
              <p className="card-text">
                <strong>Dirección:</strong> {cliente.address}
              </p>
            )}
          </div>
        </div>
      </div>
    )}
  </div>
);

}

export default BuscarCliente;
