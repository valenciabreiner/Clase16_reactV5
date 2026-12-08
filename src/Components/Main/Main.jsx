import "./Main.css";

function Main({ personajes }) {
  return (
    <div className="contenedor">
      {personajes.map((p) => (
        <div
          key={p.id}
          className="card"
          style={{ backgroundImage: `url(${p.imageUrl})` }}
        >
          <div className="sombra">
            <h3>{p.family}</h3>
            <p>{p.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Main;