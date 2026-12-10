// Indicador de carga mientras App comprueba el token guardado.
export default function Preloader(): React.JSX.Element {
  return (
    <div className="preloader" role="status" aria-label="Cargando">
      <span className="preloader__circle" />
    </div>
  );
}
