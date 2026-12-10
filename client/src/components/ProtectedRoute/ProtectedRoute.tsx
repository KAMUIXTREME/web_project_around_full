import { Navigate } from "react-router-dom";
import Preloader from "../Preloader/Preloader";

type ProtectedRouteProps = {
  isLoggedIn: boolean;
  isCheckingToken: boolean;
  children: React.ReactNode;
};

// Protege la ruta "/": solo la ve un usuario con sesión iniciada.
export default function ProtectedRoute(
  props: ProtectedRouteProps
): React.JSX.Element {
  const { isLoggedIn, isCheckingToken, children } = props;

  // Mientras llega la respuesta de /users/me todavía no sabemos si hay
  // sesión: esperamos en lugar de mandar al usuario a /signin.
  if (isCheckingToken) {
    return <Preloader />;
  }

  if (!isLoggedIn) {
    return <Navigate to="/signin" replace />;
  }

  return <>{children}</>;
}
