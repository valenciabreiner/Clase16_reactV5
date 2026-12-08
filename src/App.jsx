import { useEffect, useState } from "react";
import Header from "./Components/Header/Header";
import Menu from "./Components/Menu/Menu";
import Main from "./Components/Main/Main";
import Footer from "./Components/Footer/Footer";

function App() {
  const [personajes, setPersonajes] = useState([]);
  const [filtro, setFiltro] = useState("todos");

  const mujeres = ["Daenerys", "Sansa", "Arya", "Cersei", "Margaery", "Brienne", "Ygritte", "Catelyn", "Missandei", "Ellaria", "Gilly", "Melisandre", "Shae", "Olenna", "Lysa", "Myrcella", "Yara", "Talisa"];

  useEffect(() => {
    fetch("https://thronesapi.com/api/v2/Characters")
      .then((res) => res.json())
      .then((data) => setPersonajes(data));
  }, []);

  const filtrados = personajes.filter((p) => {
    if (filtro === "todos") return true;
    if (filtro === "Female") return mujeres.includes(p.firstName);
    if (filtro === "Male") return !mujeres.includes(p.firstName);
    return true;
  });

  return (
    <>
      <Header />
      <Menu onFiltrar={setFiltro} />
      <Main personajes={filtrados} />
      <Footer />
    </>
  );
}

export default App;