import { useContext, useState } from "react";
import { CurrentUserContext } from "../../../../../contexts/CurrentUserContext";
import { useFormValidation } from "../../../../../hooks/useFormValidation";

export default function NewCard(): React.JSX.Element {
  const { isLoading, handleAddPlaceSubmit } = useContext(CurrentUserContext);

  // Componente controlado: título y enlace se guardan en el estado.
  const [title, setTitle] = useState<string>("");
  const [link, setLink] = useState<string>("");
  const {
    errors,
    isFormValid,
    validateInput,
    getInputClassName,
    getErrorClassName,
  } = useFormValidation(false);

  function handleTitleChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setTitle(event.target.value);
    validateInput(event.target);
  }

  function handleLinkChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setLink(event.target.value);
    validateInput(event.target);
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>): void {
    event.preventDefault();
    handleAddPlaceSubmit({ name: title, link });
  }

  return (
    <form
      className="popup__form"
      id="new-card-form"
      name="new-card-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <input
        className={getInputClassName(
          "popup__input popup__input_type_card-name",
          "place-name"
        )}
        id="place-name-input"
        name="place-name"
        placeholder="Título"
        required
        minLength={2}
        maxLength={30}
        type="text"
        value={title}
        onChange={handleTitleChange}
      />
      <span className={getErrorClassName("place-name")} id="place-name-input-error">
        {errors["place-name"]}
      </span>
      <input
        className={getInputClassName("popup__input popup__input_type_url", "link")}
        id="link-input"
        name="link"
        placeholder="Enlace a la imagen"
        required
        type="url"
        value={link}
        onChange={handleLinkChange}
      />
      <span className={getErrorClassName("link")} id="link-input-error">
        {errors.link}
      </span>
      <button
        className="button popup__button"
        type="submit"
        disabled={!isFormValid || isLoading}
      >
        {isLoading ? "Creando..." : "Crear"}
      </button>
    </form>
  );
}
