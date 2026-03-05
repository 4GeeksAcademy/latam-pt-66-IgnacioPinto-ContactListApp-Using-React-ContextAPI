export const initialStore = () => {
  return {
    // Definicion de Slug de la agenda, es un identificador unico para cada agenda, se utiliza para hacer las peticiones a la API

    slug: "ignacio_agenda",
    // Array vacio para los contactos
    contacts: []
  }
};

// Store Reducer, es una funcion que recibe el estado actual y una accion, y devuelve un nuevo estado dependiendo de la accion que se le pase

export default function storeReducer(store, action = {}) {
  switch(action.type) {
    case 'set_contacts':
      // Reemplaza todos los contactos actuales con los nuevos que vienen de la llamada a la API
      return {
        ...store,
        contacts: action.payload
      };
      case 'add_contact':
        // Agrega un nuevo contact al final del array
        return {
          ...store,
          contacts: [...store.contacts, action.payload]
        };
        // Aqui luego agregaremos el 'delete_contact'
        default:
          throw Error('Unknown action.')
  }
};




