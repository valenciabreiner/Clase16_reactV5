function Menu({ onFiltrar }) {
  return (
    <nav>
      <button onClick={() => onFiltrar("todos")}>Inicio</button>
      <button onClick={() => onFiltrar("Male")}>Hombres</button>
      <button onClick={() => onFiltrar("Female")}>Mujeres</button>
    </nav>
  );
}

export default Menu;