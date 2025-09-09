import { useEffect, useState } from "react";
import ExcusasGenerator from "./components/ExcusasGenerador";
import ExcusasList from "./components/ExcusasList";
import FavoriteList from "./components/FavoriteList";
import type { Excuse } from "./types";


// Lista inicial de excusas
const initialExcuses: Excuse[] = [
  { id: 1, text: "No hice la tarea porque mi perro abrió un canal de YouTube", count: 0 },
  { id: 2, text: "Llegué tarde porque me perdí en mi propio barrio", count: 0 },
  { id: 3, text: "No pude venir porque me quedé atrapado en un videojuego", count: 0 },
  { id: 4, text: "No cociné porque el microondas se declaró vegano", count:0},
  { id: 5, text: "No fui al trabajo porque me quedé atrapado en un sueño y aún no despierto", count:0},
  { id: 6, text: "No estudié porque un duende me escondió los apuntes", count:0},
  { id: 7, text: "No llegué a tiempo porque una vaca estaba dando conferencia en la calle", count:0},
  { id: 8, text: "No lavé los platos porque estaban en huelga", count:0},
  { id: 9, text: "No prendí la cámara porque un fantasma estaba usando el WiFi", count:0},
  { id: 10, text: "No limpié porque la escoba se fue a Hogwarts", count:0},
  { id: 11, text: "No respondí antes porque mi sillón me absorbió", count:0},
  { id: 12, text: "No entregué el informe porque el Word se convirtió en un poema", count:0},
  { id: 13, text: "No llegué porque un gato ninja bloqueaba la puerta", count:0},
  { id: 14, text: "No participé porque mi teclado solo escribe en egipcio antiguo", count:0},
  { id: 15, text: "No practiqué porque el balón se escapó con otro equipo", count:0},
  { id: 16, text: "No atendí la llamada porque mi celular estaba meditando.", count:0},
  { id: 17, text: "No cargué la compu porque el enchufe tenía vacaciones", count:0}
];



function App() {
  const [excuses, setExcuses] = useState<Excuse[]>(initialExcuses);
  const [currentExcuse, setCurrentExcuse] = useState<Excuse | null>(null);
  const [favorites, setFavorites] = useState<Excuse[]>([]);
  

  // 🔹 Guardar cambios en localStorage
  useEffect(() => {
    localStorage.setItem("excuses", JSON.stringify(excuses));
  }, [excuses]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  /*useEffect(() => 
    localStorage.setItem("usageCount", JSON.stringify(usageCount));
  }, [usageCount]);*/

  // Cargar de localStorage
  useEffect(() => {
    const savedExcuses = localStorage.getItem("excuses");
    const savedFavorites = localStorage.getItem("favorites");

    if (savedExcuses) {
      const parsedExcuses = JSON.parse(savedExcuses) as Excuse[];
      if (parsedExcuses.length > 0) {
        setExcuses(parsedExcuses);
      }
    }

    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites) as Excuse[]);
    }
  }, []);

  // 🔹 Generar excusa aleatoria
  const generateExcuse = () => {
    const random = excuses[Math.floor(Math.random() * excuses.length)];
    //const newExcuse = excuses[randomIndex];
    setCurrentExcuse(random);

    // incrementar contador
    setExcuses(prev => 
      prev.map(e =>
        e.id === random.id? {...e, count: e.count + 1 } : e
      )
    )  
  };

  // 🔹 Agregar a favoritos
  const addToFavorites = (excuse: Excuse) => {
    if (!favorites.find(f => f.id === excuse.id)) {
      setFavorites([...favorites, excuse]);
    }
  };

  // Eliminar de Favoritos 
  const  removeFromFavorites = (id: number) =>{
    setFavorites(favorites.filter(f=> f.id !== id));
  }

  return (
    <div>
      <h1>🎉 Generador de Excusas Divertidas 🎉</h1>

      <ExcusasGenerator 
        currentExcuse={currentExcuse}
        onGenerate={generateExcuse}
        onFavorite={addToFavorites}
      />
      <ExcusasList excuses={excuses} setExcuses={setExcuses} />
      <FavoriteList favorites={favorites} onRemove={removeFromFavorites} />
    </div>
  );
}

export default App;
