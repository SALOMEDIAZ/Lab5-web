import { useNavigate } from "react-router-dom";
export const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      <h1>HOME</h1>
      <button onClick={() => navigate("/pokemon")}>Ver Pokémons</button>
    </>
  );
};