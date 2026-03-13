import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Pokes = () => {
  const [pokes, setPokes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const getPokes = async () => {
      try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
        const data = await res.json();
        setPokes(data.results);
      } catch (error) {
        console.log(error);
      }
    };
    getPokes();
  }, []);

  const getIdFromUrl = (url) => {
    const parts = url.split("/").filter(Boolean);
    return parts[parts.length - 1];
  };

  return (
    <main className="page">
      <h1>POKÉMONS</h1>
      <div className="pokemon-list">
        {pokes.map((poke) => {
          const id = getIdFromUrl(poke.url);
          return (
            <div key={poke.name} className="pokemon-card">
              <h2>{poke.name}</h2>
              <button onClick={() => navigate(`/pokemon/${id}`)}>
                Ver detalles
              </button>
            </div>
          );
        })}
      </div>
    </main>
  );
};
