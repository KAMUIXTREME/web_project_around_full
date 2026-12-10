import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Header from "./Header/Header";
import Main from "./Main/Main";
import Footer from "./Footer/Footer";
import Login from "./Login/Login";
import Register from "./Register/Register";
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute";
import InfoTooltip from "./InfoTooltip/InfoTooltip";
import Preloader from "./Preloader/Preloader";
import { api } from "../utils/api";
import * as auth from "../utils/auth";
import type { AuthCredentials } from "../utils/auth";
import { getToken, removeToken, setToken } from "../utils/token";
import { CurrentUserContext } from "../contexts/CurrentUserContext";
import type {
  AvatarFormData,
  CardData,
  CardFormData,
  PopupConfig,
  UserData,
  UserFormData,
} from "../types/types";

function App(): React.JSX.Element {
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [cards, setCards] = useState<CardData[]>([]);
  const [popup, setPopup] = useState<PopupConfig | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Estado de autenticación.
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  // Solo hay algo que comprobar si existe un token guardado.
  const [isCheckingToken, setIsCheckingToken] = useState<boolean>(() =>
    Boolean(getToken())
  );
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(false);
  const [isInfoTooltipOpen, setIsInfoTooltipOpen] = useState<boolean>(false);
  const [isAuthSuccess, setIsAuthSuccess] = useState<boolean>(false);

  const navigate = useNavigate();

  // Al montar: si hay un token guardado, una sola petición a GET /users/me
  // sirve para dos cosas a la vez: validar el token y obtener el perfil
  // completo (con el email). Mientras tanto isCheckingToken = true, así que
  // ProtectedRoute espera en lugar de mandar al usuario a /signin.
  useEffect(() => {
    if (!getToken()) {
      return;
    }

    (async () => {
      try {
        const userData = await api.getUserInfo();
        setCurrentUser(userData);
        setIsLoggedIn(true);
      } catch (error) {
        // Token inválido o caducado: se borra y el usuario queda como visitante.
        console.error(error);
        removeToken();
      } finally {
        setIsCheckingToken(false);
      }
    })();
  }, []);

  // Las tarjetas del usuario se piden cuando la sesión queda iniciada. El
  // perfil ya llegó con /users/me o con la respuesta de /signin.
  useEffect(() => {
    if (!isLoggedIn) {
      return;
    }

    (async () => {
      try {
        const initialCards = await api.getInitialCards();
        setCards(initialCards);
      } catch (error) {
        console.error(error);
      }
    })();
  }, [isLoggedIn]);

  const handleRegister = async (credentials: AuthCredentials): Promise<void> => {
    setIsAuthLoading(true);
    try {
      await auth.register(credentials);
      setIsAuthSuccess(true);
      navigate("/signin", { replace: true });
    } catch (error) {
      console.error(error);
      setIsAuthSuccess(false);
    } finally {
      setIsInfoTooltipOpen(true);
      setIsAuthLoading(false);
    }
  };

  const handleLogin = async (credentials: AuthCredentials): Promise<void> => {
    setIsAuthLoading(true);
    try {
      const { token, user } = await auth.authorize(credentials);
      setToken(token);
      setCurrentUser(user);
      setIsLoggedIn(true);
      navigate("/", { replace: true });
    } catch (error) {
      console.error(error);
      setIsAuthSuccess(false);
      setIsInfoTooltipOpen(true);
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleSignOut = (): void => {
    // Se borran el token y también los datos del usuario.
    removeToken();
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCards([]);
    setPopup(null);
    navigate("/signin", { replace: true });
  };

  const handleCloseInfoTooltip = (): void => {
    setIsInfoTooltipOpen(false);
  };

  // /signin y /signup: un usuario con sesión iniciada vuelve a "/". Mientras
  // se comprueba el token se muestra el indicador de carga.
  const renderAuthPage = (page: React.JSX.Element): React.JSX.Element => {
    if (isCheckingToken) {
      return <Preloader />;
    }
    return isLoggedIn ? <Navigate to="/" replace /> : page;
  };

  const handleOpenPopup = (popupConfig: PopupConfig): void => {
    setPopup(popupConfig);
  };

  const handleClosePopup = (): void => {
    setPopup(null);
  };

  const handleCardLike = async (card: CardData): Promise<void> => {
    const isLiked = card.isLiked;

    try {
      const newCard = isLiked
        ? await api.removeLike(card._id)
        : await api.addLike(card._id);
      setCards((state) =>
        state.map((currentCard) =>
          currentCard._id === card._id ? newCard : currentCard
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const handleCardDelete = async (card: CardData): Promise<void> => {
    setIsLoading(true);
    try {
      await api.deleteCard(card._id);
      setCards((state) =>
        state.filter((currentCard) => currentCard._id !== card._id)
      );
      setPopup(null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateUser = async (data: UserFormData): Promise<void> => {
    setIsLoading(true);
    try {
      const newUserData = await api.updateUserInfo(data);
      setCurrentUser(newUserData);
      setPopup(null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateAvatar = async (data: AvatarFormData): Promise<void> => {
    setIsLoading(true);
    try {
      const newUserData = await api.updateAvatar(data);
      setCurrentUser(newUserData);
      setPopup(null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddPlaceSubmit = async (data: CardFormData): Promise<void> => {
    setIsLoading(true);
    try {
      const newCard = await api.addCard(data);
      setCards((state) => [newCard, ...state]);
      setPopup(null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <CurrentUserContext.Provider
      value={{
        currentUser,
        isLoading,
        handleUpdateUser,
        handleUpdateAvatar,
        handleAddPlaceSubmit,
      }}
    >
      <div className="page__content">
        <Header
          isLoggedIn={isLoggedIn}
          email={currentUser?.email ?? ""}
          onSignOut={handleSignOut}
        />
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute
                isLoggedIn={isLoggedIn}
                isCheckingToken={isCheckingToken}
              >
                <Main
                  cards={cards}
                  popup={popup}
                  handleOpenPopup={handleOpenPopup}
                  handleClosePopup={handleClosePopup}
                  onCardLike={handleCardLike}
                  onCardDelete={handleCardDelete}
                />
                <Footer />
              </ProtectedRoute>
            }
          />
          <Route
            path="/signin"
            element={renderAuthPage(
              <Login isLoading={isAuthLoading} onLogin={handleLogin} />
            )}
          />
          <Route
            path="/signup"
            element={renderAuthPage(
              <Register isLoading={isAuthLoading} onRegister={handleRegister} />
            )}
          />
          {/* Cualquier otra ruta: "/" decide si hay sesión o manda a /signin. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <InfoTooltip
          isOpen={isInfoTooltipOpen}
          isSuccess={isAuthSuccess}
          onClose={handleCloseInfoTooltip}
        />
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
