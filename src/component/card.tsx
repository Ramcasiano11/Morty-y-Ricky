import "./card.css"

interface Props{
    imagen: string;
    nombre: string;
    estatus: string;
    especie: string;
    genero: string;
    origen: string;
}

function Card({imagen, nombre, estatus, especie, genero, origen}: Props){
    return(
        <>
        <div className="card">
            <img src={imagen} alt={nombre}/>
            <div className="info">
                <h3>{nombre}</h3>
                <h3>{estatus}</h3>
                <h3>{especie}</h3>
                <h3>{genero}</h3>
                <h3>{origen}</h3>
            </div>
        </div>
        </>
    )
}

export default Card;