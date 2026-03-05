import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";


export const Home = () => {

  const {store, dispatch} = useGlobalReducer()

  // borrar un contacto
  const [contactIdToDelete, setContactIdToDelete] = useState(null)

  // Esta funcion llama a la API

  const fetchContacts = async () => {
	try {
		const response = await fetch(`https://playground.4geeks.com/contact/agendas/${store.slug}/contacts`)
		if (response.ok) {
			const data = await response.json();
			// se manda al storeReducer
			dispatch({type: 'set_contacts', payload: data.contacts});

		} else if(response.status === 404) {
			console.log('La agenda no existe aun. Intenta creando un contact primero')

			// peticion POST para la crear la agenda vacia
			const createAgendaResponse = await fetch(`https://playground.4geeks.com/contact/agendas/${store.slug}`, {
				method: "POST"
			});
			if(createAgendaResponse.ok) {
				console.log("Agenda creada con exito! Ya puedes agregar contactos.");
			} else {
				console.error("Hubo un problema al crear la agenda.");
			}
		}
	} catch (error) {
		console.error("Error fetching contacts:", error);
	}
  }

  // useEffect se ejecuta al cargar la pagina
	useEffect(() => {
		fetchContacts();
	}, []);

	// Funcion para borrar el contacto
	const deleteContact = async () => {
		if(!contactIdToDelete) return; // sin ID no se hace nada

		const url = `https://playground.4geeks.com/contact/agendas/${store.slug}/contacts/${contactIdToDelete}`;

		try {
			const response = await fetch(url, {
				method: 'DELETE' // metodo para borrar
			});
			if (response.ok) {
				console.log('Contact borraro con exito');
				fetchContacts();
			} else {
				console.error("Error al borrar el contact");
			} 
		} catch (error) {
				console.error("Error en la peticion de borrado:", error);
			}
	};

	return (
		<div className="container mt-5">
			<div className="d-flex justify-content-end mb-3">
				<Link to="/add">
					<button className="btn btn-success">Add new contact</button>
				</Link>
			</div>

			<div className="list-group">
			{/* Usando Map en el arreglo del Store global*/}

			{store.contacts.map((contact) => (
				<div key={contact.id} className="list-group-item d-flex justify-content-between align-items-center p-3">

				{/* Lado izquierdo: foto y detalles */}
				<div className="d-flex align-items-center">
					<img
						src={rigoImageUrl}
						alt="Contact profile"
						className='rounded-circle me-3'
						style={{width: "80px", height: "80px", objectFit: "cover"}}
					/>

					<div>
						<h5 className="mb-1">{contact.name}</h5>
                		<p className="mb-0 text-muted"><i className="fa-solid fa-location-dot me-2"></i>{contact.address}</p>
                		<p className="mb-0 text-muted"><i className="fa-solid fa-phone me-2"></i>{contact.phone}</p>
                		<p className="mb-0 text-muted"><i className="fa-solid fa-envelope me-2"></i>{contact.email}</p>
					</div>
				</div>

						<div>
					{/* Botón de Editar: Nos llevará a una nueva ruta con el ID del contacto */}
					<Link to={`/edit/${contact.id}`}>
						<button className="btn btn-link text-dark"><i className="fa-solid fa-pencil"></i></button>
					</Link>
					
					{/* Botón de Borrar: Guarda el ID y abre el Modal */}
					<button 
						className="btn btn-link text-dark" 
						data-bs-toggle="modal" 
						data-bs-target="#deleteModal"
						onClick={() => setContactIdToDelete(contact.id)}
					>
						<i className="fa-solid fa-trash"></i>
					</button>
					</div>
				</div>
			))}

			</div>

			{/* 3. El Modal de Bootstrap (Oculto por defecto) */}
				<div className="modal fade" id="deleteModal" tabIndex="-1" aria-labelledby="deleteModalLabel" aria-hidden="true">
					<div className="modal-dialog">
					<div className="modal-content">
						<div className="modal-header">
						<h5 className="modal-title" id="deleteModalLabel">¿Estas seguro que quieres borrar el contacto?</h5>
						<button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
						</div>
						<div className="modal-body">
						Esto borrara el contacto de la lista
						</div>
						<div className="modal-footer">
						<button type="button" className="btn btn-secondary" data-bs-dismiss="modal">No</button>
						{/* Al hacer clic en Yes, llamamos a deleteContact y cerramos el modal con el atributo de Bootstrap */}
						<button 
							type="button" 
							className="btn btn-primary" 
							data-bs-dismiss="modal"
							onClick={deleteContact}
						>
							Si
						</button>
						</div>
					</div>
					</div>
				</div>

		</div>
	);
}; 