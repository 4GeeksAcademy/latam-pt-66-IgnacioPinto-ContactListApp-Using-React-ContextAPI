import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";


export const Home = () => {

  const {store, dispatch} = useGlobalReducer()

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

				{/* Lado Derecho: botones de accion */}

				<div>
					<button className="btn btn-link text-dark"><i className="fa-solid fa-pencil"></i></button>
					<button className="btn btn-link text-dark"><i className="fa-solid fa-trash"></i></button>
            	</div>

				</div>
			))}

			</div>

		</div>
	);
}; 