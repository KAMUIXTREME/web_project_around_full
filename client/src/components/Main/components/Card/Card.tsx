import { useContext } from "react";
import { CurrentUserContext } from "../../../../contexts/CurrentUserContext";
import type { CardData, PopupConfig } from "../../../../types/types";
import ImagePopup from "../Popup/ImagePopup/ImagePopup";
import RemoveCard from "../Popup/RemoveCard/RemoveCard";

type CardProps = {
  card: CardData;
  handleOpenPopup: (popupConfig: PopupConfig) => void;
  handleCardLike: (card: CardData) => Promise<void>;
  handleCardDelete: (card: CardData) => Promise<void>;
};

export default function Card(props: CardProps): React.JSX.Element {
  const { card, handleOpenPopup, handleCardLike, handleCardDelete } = props;
  const { name, link } = card;
  const { currentUser } = useContext(CurrentUserContext);

  // El botón de eliminar solo aparece en las tarjetas del usuario actual.
  const isOwnCard = card.owner === currentUser?._id;

  const cardLikeButtonClassName = `card__like-button ${
    card.isLiked ? "card__like-button_is-active" : ""
  }`;

  // Ventana emergente sin título: solo muestra la imagen ampliada.
  const imageComponent: PopupConfig = {
    children: <ImagePopup card={card} />,
  };

  // Ventana de confirmación antes de eliminar la tarjeta.
  const removeCardComponent: PopupConfig = {
    title: "¿Estás seguro?",
    isConfirmation: true,
    children: <RemoveCard card={card} handleCardDelete={handleCardDelete} />,
  };

  return (
    <li className="card">
      <img
        className="card__image"
        src={link}
        alt={name}
        onClick={() => handleOpenPopup(imageComponent)}
      />
      {isOwnCard && (
        <button
          aria-label="Eliminar tarjeta"
          className="card__delete-button"
          type="button"
          onClick={() => handleOpenPopup(removeCardComponent)}
        />
      )}
      <div className="card__description">
        <h2 className="card__title">{name}</h2>
        <button
          aria-label="Botón Me gusta"
          type="button"
          className={cardLikeButtonClassName}
          onClick={() => handleCardLike(card)}
        />
      </div>
    </li>
  );
}
