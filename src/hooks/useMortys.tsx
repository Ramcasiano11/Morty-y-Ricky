import {useState, useEffect} from 'react';
import type { Morty } from '../types';


// Hook personalizado para obtener la lista de Mortys desde la API
const useMortys =() => {
    // Estado para guardar la lista de Mortys
    const [mortys, setMortys] = useState<Morty[]>([]);

    // Función para traer los Mortys desde la API
    const traerMortys = async()=>{
        try {
            const respuesta = await fetch("https://rickandmortyapi.com/api/character?limit=20");
            // Convierte la respuesta a JSON
            const datos = await respuesta.json();
            // Mapea los resultados para obtener solo los campos necesarios
            const lista = datos.results.map((m:any)=> ({
                nombre: m.name,
                estatus: m.status,
                especie: m.species,
                genero: m.gender,
                origen: m.origin.name,
                imagen: m.image
            }))
            // Actualiza el estado con la lista de Mortys
            setMortys(lista);
        }
        catch(error){
            console.error("No hay mortys :(",error);
        }
    }

    // Llama a traerMortys una sola vez cuando el componente se monta
    useEffect(()=>{
        traerMortys()
    },[])


    // Retorna la lista de Mortys para que otros componentes la usen
    return {
        mortys,
    }
}

export default useMortys;