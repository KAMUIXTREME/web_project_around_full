import { useContext } from "react";
import { CurrentUserContext } from "../../contexts/CurrentUserContext";
import type { CardData, PopupConfig } from "../../types/types";
import avatar from "../../images/avatar.jpg";
import Card from "./components/Card/Card";
import Popup from "./components/Popup/Popup";
import NewCard from "./components/Popup/NewCard/NewCard";
import EditProfile from "./components/Popup/EditProfile/EditProfile";
import EditAvatar from "./components/Popup/EditAvatar/EditAvatar";

type MainProps = {
  cards: CardData[];
  popup: PopupConfig | null;
  handleOpenPopup: (popupConfig: PopupConfig) => void;
  handleClosePopup: () => void;
  onCardLike: (card: CardData) => Promise<void>;
  onCardDelete: (card: CardData) => Promise<void>;
};

export default function Main(props: MainProps): React.JSX.Element {
  const {
    cards,
    popup,
    handleOpenPopup,
    handleClosePopup,
    onCardLike,
    onCardDelete,
  } = props;
  const { currentUser } = useContext(CurrentUserContext);

  const newCardPopup: PopupConfig = {
    title: "Nuevo lugar",
    children: <NewCard />,
  };

  const editProfilePopup: PopupConfig = {
    title: "Editar perfil",
    children: <EditProfile />,
  };

  const editAvatarPopup: PopupConfig = {
    title: "Cambiar foto de perfil",
    children: <EditAvatar />,
  };

  return (
    <main className="content">
      <section className="profile page__section">
        <div className="profile__avatar-container">
          <img
            className="profile__image"
            src={currentUser?.avatar ?? avatar}
            alt="Avatar"
          />
          <button
            aria-label="Editar foto de perfil"
            className="profile__avatar-overlay"
            type="button"
            onClick={() => handleOpenPopup(editAvatarPopup)}
          />
        </div>
        <div className="profile__info">
          <h1 className="profile__title">{currentUser?.name}</h1>
          <button
            aria-label="Editar perfil"
            className="profile__edit-button"
            type="button"
            onClick={() => handleOpenPopup(editProfilePopup)}
          />
          <p className="profile__description">{currentUser?.about}</p>
        </div>
        <button
          aria-label="Agregar tarjeta"
          className="profile__add-button"
          type="button"
          onClick={() => handleOpenPopup(newCardPopup)}
        />
      </section>
      <section className="cards page__section">
        <ul className="cards__list">
          {cards.map((card) => (
            <Card
              key={card._id}
              card={card}
              handleOpenPopup={handleOpenPopup}
              handleCardLike={onCardLike}
              handleCardDelete={onCardDelete}
            />
          ))}
        </ul>
      </section>

      {popup && (
        <Popup
          title={popup.title}
          isConfirmation={popup.isConfirmation}
          isOpen={popup !== null}
          onClose={handleClosePopup}
        >
          {popup.children}
        </Popup>
      )}
    </main>
  );
}
