import { useContext } from "react";
import { CurrentUserContext } from "../../../../../contexts/CurrentUserContext";
import type { CardData } from "../../../../../types/types";

type RemoveCardProps = {
  card: CardData;
  handleCardDelete: (card: CardData) => Promise<void>;
};

export default function RemoveCard(props: RemoveCardProps): React.JSX.Element {
  const { card, handleCardDelete } = props;
  const { isLoading } = useContext(CurrentUserContext);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>): void {
    event.preventDefault();
    handleCardDelete(card);
  }

  return (
    <form
      className="popup__form"
      id="delete-confirmation-form"
      name="delete-confirmation-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <button className="button popup__button" type="submit" disabled={isLoading}>
        {isLoading ? "Eliminando..." : "Sí"}
      </button>
    </form>
  );
}
