import { useState } from "react";
import type React from "react";
import type { Excuse } from "../types";

interface Props {
  excuses: Excuse[];
  setExcuses: React.Dispatch<React.SetStateAction<Excuse[]>>;
}

const ExcusasList: React.FC<Props> = ({ excuses, setExcuses }) => {
  const [newExcuse, setNewExcuse] = useState(""); 
  const [showList, setShowList] = useState(false); // controla si se ve la lista

  const handleAddExcuse = () => {
    if (newExcuse.trim() === "") return;
    setExcuses([...excuses, { id: Date.now(), text: newExcuse, count: 0 }]);
    setNewExcuse("");
  };

  const handleRemoveExcuse = (id: number) => {
    setExcuses(excuses.filter(e => e.id !== id));
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2
        style={{ cursor: "pointer" }}
        onClick={() => setShowList(!showList)}
      >
        {showList ? "⬆️ Ocultar excusas" : "⬇️ Mostrar excusas"}
      </h2>

      {/* Input para agregar nueva excusa */}
      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Escribe tu excusa"
          value={newExcuse}
          onChange={(e) => setNewExcuse(e.target.value)}
          style={{ padding: "5px", width: "300px" }}
        />
        <button onClick={handleAddExcuse} style={{ marginLeft: "5px" }}>
          ➕ Agregar
        </button>
      </div>

       /* Lista solo si showList es true */
      {showList && (
        <ul>
          {excuses.map(e => (
            <li key={e.id} style={{ marginBottom: "5px" }}>
              {e.text} (usada {e.count} veces)
              <button 
                onClick={() => handleRemoveExcuse(e.id)} 
                style={{ marginLeft: "5px" }}
              >
                🗑️
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ExcusasList;