import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export const PokesDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [poke, setPoke] = useState(null);

  useEffect(() => {
    const getPoke = async () => {
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await res.json();
        setPoke(data);
      } catch (error) {
        console.log(error);
      }
    };
    getPoke();
  }, [id]);

  if (!poke) return <p>Cargando...</p>;

  return (
    <main className="page">
      <div className="pokemon-card">
        <h1>{poke.name}</h1>
        <img src={poke.sprites.front_default} alt={poke.name} />
        <p>Altura: {poke.height}</p>
        <p>Peso: {poke.weight}</p>
        <button onClick={() => navigate(-1)}>Volver</button>
      </div>
    </main>
  );
};
