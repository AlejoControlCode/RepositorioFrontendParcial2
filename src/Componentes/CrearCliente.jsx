import { useState } from "react";

function CrearCliente() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    address: "",
    photoUrl: "",
  });

  const [alerta, setAlerta] = useState(null); 
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const GuardarUsuario = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/users/CrearUsuario", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.status === "Success") {
        setAlerta({ tipo: "success", mensaje: data.menssage });

        setFormData({
          name: "",
          email: "",
          phone: "",
          age: "",
          address: "",
          photoUrl: "",
        });

        setTimeout(() => setAlerta(null), 3000);
      } else {
        setAlerta({ tipo: "danger", mensaje: "Error al crear usuario" });
        setTimeout(() => setAlerta(null), 3000);
      }
    } catch (error) {
      console.error("Error al crear el usuario:", error);
    }
  };

  return (
    <div className="container my-5 d-flex justify-content-center">
      <div className="col-md-6 col-lg-5">
        <div className="card shadow-lg border-0 rounded-4">
          <div className="card-body p-4">
            <h3 className="text-center text-primary fw-bold mb-4">
              Crear Usuario
            </h3>

            <form onSubmit={GuardarUsuario}>
              <div className="mb-3">
                <label className="form-label">Nombre</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  placeholder="Ingrese el nombre"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  placeholder="Ingrese el correo electrónico"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Teléfono</label>
                <input
                  type="text"
                  className="form-control"
                  name="phone"
                  placeholder="Ingrese el teléfono"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Edad</label>
                <input
                  type="number"
                  className="form-control"
                  name="age"
                  placeholder="Ingrese la edad"
                  value={formData.age}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Dirección</label>
                <input
                  type="text"
                  className="form-control"
                  name="address"
                  placeholder="Ingrese la dirección"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">URL de la Foto</label>
                <input
                  type="text"
                  className="form-control"
                  name="photoUrl"
                  placeholder="Pegue la URL de la foto"
                  value={formData.photoUrl}
                  onChange={handleChange}
                />
              </div>

              <div className="d-grid">
                <button type="submit" className="btn btn-primary fw-semibold">
                  Crear Usuario
                </button>
              </div>
            </form>

            {alerta && (
              <div
                className={`alert alert-${alerta.tipo} mt-3`}
                role="alert"
              >
                {alerta.mensaje}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CrearCliente;
