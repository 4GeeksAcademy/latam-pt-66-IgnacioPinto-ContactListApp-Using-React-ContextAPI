// src/components/EditContact.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const EditContact = () => {
  const { store } = useGlobalReducer();
  const navigate = useNavigate();
  
  // 1. Extraemos el parámetro dinámico de la URL (ej. el 123 de /edit/123)
  const { id } = useParams();

  // 2. Mismo estado que en AddContact
  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  // 3. Este useEffect busca el contacto a editar apenas carga la página
  useEffect(() => {
    // Buscamos en el store el contacto que coincida con el ID de la URL
    // Nota: El id de useParams es un string, por eso lo comparamos o lo parseamos
    const contactToEdit = store.contacts.find((c) => c.id.toString() === id);

    if (contactToEdit) {
      // Si lo encontramos, pre-llenamos el estado (y por ende, el formulario)
      setContact({
        name: contactToEdit.name,
        email: contactToEdit.email,
        phone: contactToEdit.phone,
        address: contactToEdit.address
      });
    }
  }, [id, store.contacts]); // Se ejecuta cuando cambian estas variables

  const handleChange = (e) => {
    setContact({
      ...contact,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 4. La URL ahora incluye el ID del contacto específico al final
    const url = `https://playground.4geeks.com/contact/agendas/${store.slug}/contacts/${id}`;

    try {
      const response = await fetch(url, {
        method: "PUT", // 🔥 Método PUT significa ACTUALIZAR
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(contact)
      });

      if (response.ok) {
        console.log("¡Contacto actualizado con éxito!");
        navigate("/"); // Regresamos a la lista
      } else {
        const errorBody = await response.json();
        console.error("Error al actualizar:", errorBody);
      }
    } catch (error) {
      console.error("Hubo un error en la petición:", error);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Edit contact</h1>
      
      <form onSubmit={handleSubmit} className="col-md-8 col-lg-6 mx-auto">
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input type="text" className="form-control" name="name" value={contact.name} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" className="form-control" name="email" value={contact.email} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Phone</label>
          <input type="tel" className="form-control" name="phone" value={contact.phone} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Address</label>
          <input type="text" className="form-control" name="address" value={contact.address} onChange={handleChange} required />
        </div>

        <button type="submit" className="btn btn-primary w-100">Save modifications</button>
        
        <Link to="/" className="mt-3 d-inline-block">
          or get back to contacts
        </Link>
      </form>
    </div>
  );
};