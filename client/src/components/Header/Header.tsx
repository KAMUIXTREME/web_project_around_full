import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../images/logo.svg";

type HeaderProps = {
  isLoggedIn: boolean;
  email: string;
  onSignOut: () => void;
};

// El encabezado cambia según la sesión:
// - visitante: enlace a la otra página de autenticación;
// - usuario autenticado: email + «Cerrar sesión» (en móvil, dentro de un
//   menú que se abre con el botón hamburguesa).
export default function Header(props: HeaderProps): React.JSX.Element {
  const { isLoggedIn, email, onSignOut } = props;
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const isSigninPage = pathname === "/signin";

  function toggleMenu(): void {
    setIsMenuOpen((isOpen) => !isOpen);
  }

  function handleSignOutClick(): void {
    setIsMenuOpen(false);
    onSignOut();
  }

  return (
    <header className="header page__section">
      <img
        alt="Logotipo Around The U.S."
        className="logo header__logo"
        src={logo}
      />
      {isLoggedIn ? (
        <>
          <div
            className={`header__user-menu ${
              isMenuOpen ? "header__user-menu_opened" : ""
            }`}
          >
            <p className="header__email">{email}</p>
            <button
              className="header__logout"
              type="button"
              onClick={handleSignOutClick}
            >
              Cerrar sesión
            </button>
          </div>
          <button
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            className={`header__menu-button ${
              isMenuOpen ? "header__menu-button_opened" : ""
            }`}
            type="button"
            onClick={toggleMenu}
          />
        </>
      ) : (
        <Link className="header__link" to={isSigninPage ? "/signup" : "/signin"}>
          {isSigninPage ? "Regístrate" : "Iniciar sesión"}
        </Link>
      )}
    </header>
  );
}
