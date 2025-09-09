import type { Excuse } from "../types";
import { useState } from "react";



interface Props {
  favorites: Excuse[];
  onRemove: (id: number) => void;
}

const FavoriteList: React.FC<Props> = ({ favorites, onRemove }) => {
  const [showFavorites, setShowFavorites] = useState(false);

  return (
    <div style={{ marginTop: "20px" }}>
      <h2
        style={{ cursor: "pointer" }}
        onClick={() => setShowFavorites(!showFavorites)}
      >
        {showFavorites ? "⬆️ Ocultar favoritas" : "⬇️ Mostrar favoritas"}
      </h2>

      {showFavorites && (
        <ul>
          {favorites.length === 0 ? (
            <li>No tienes excusas favoritas todavía 😅</li>
          ) : (
            favorites.map((f) => (
              <li key={f.id} style={{ marginBottom: "5px" }}>
                {f.text} (usada {f.count} veces)
             <button onClick={() => onRemove(f.id)}>❌</button>

              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
};

/*interface Props {
  favorites: Excuse[];
  onRemove: (id:number) => void;
}

const FavoriteList: React.FC<Props> = ({favorites, onRemove}) => {
  return (
    <div>
      <h2>Listado de Excusas Favoritas</h2>
        {favorites.length ===0?<p>No hay Favoritas Aun.</p> : null }
      <ul>
        {favorites.map(f =>(
          <li key={f.id}>
            {f.text}
            <button onClick={() => onRemove(f.id)}>❌</button>
          </li>  
        ))}
      </ul>
    </div>
  )
};*/
export default FavoriteList;

