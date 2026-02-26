
// Importa los estilos de la aplicación
import './App.css'
// Importa los componentes Title y Card
import {Title, Card} from './component/index'
// Importa el hook personalizado para obtener los Mortys
import useMortys from './hooks/useMortys'


// Componente principal de la aplicación
function App() {

  // Obtiene la lista de Mortys usando el hook personalizado
  const {mortys} = useMortys()

  return (
    <>
      {/* Título de la aplicación */}
      <Title texto="Rick y morty practica"/>
      {/* Muestra una tarjeta por cada Morty */}
      {mortys.map(m => (
        <Card
          key={m.nombre} // Se recomienda usar una key única
          nombre={m.nombre}
          estatus={m.estatus}
          especie={m.especie}
          genero={m.genero}
          origen={m.origen}
          imagen={m.imagen}
        />
      ))}
    </>
  )
}


// Exporta el componente principal
export default App
