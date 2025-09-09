import type { Excuse } from "../types";

interface Props {
  currentExcuse: Excuse | null;
  onGenerate: () => void;
  onFavorite: (excuse: Excuse) => void;
}

const ExcusasGenerator: React.FC<Props> = ({ currentExcuse, onGenerate, onFavorite }) => {
  return (
    <div>
      <button onClick={onGenerate}>Generar Excusa</button>
      {currentExcuse && (
        <div>
          <p>{currentExcuse.text}</p>
          <button onClick={() => onFavorite(currentExcuse)}>⭐ Favorito</button>
        </div>
      )}
    </div>
  );
};

export default ExcusasGenerator;