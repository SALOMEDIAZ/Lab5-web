import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { Pokes } from "./pages/Pokes";
import { PokesDetail } from "./pages/PokesDetail";
function App() {
  return (
    <>
      <Routes>
  <Route path="/" element={<Home />} /> 
  <Route path="/pokemon" element={<Pokes />} />
  <Route path="/pokemon/:id" element={<PokesDetail />} />
</Routes>
    </>
  );
}

export default App;