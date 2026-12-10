import { useContext, useState } from "react";
import { CurrentUserContext } from "../../../../../contexts/CurrentUserContext";
import { useFormValidation } from "../../../../../hooks/useFormValidation";

export default function EditProfile(): React.JSX.Element {
  const { currentUser, isLoading, handleUpdateUser } =
    useContext(CurrentUserContext);

  // Componente controlado: los campos empiezan con los datos actuales.
  const [name, setName] = useState<string>(currentUser?.name || "");
  const [description, setDescription] = useState<string>(
    currentUser?.about || ""
  );
  const {
    errors,
    isFormValid,
    validateInput,
    getInputClassName,
    getErrorClassName,
  } = useFormValidation(Boolean(currentUser));

  function handleNameChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setName(event.target.value);
    validateInput(event.target);
  }

  function handleDescriptionChange(
    event: React.ChangeEvent<HTMLInputElement>
  ): void {
    setDescription(event.target.value);
    validateInput(event.target);
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>): void {
    event.preventDefault();
    handleUpdateUser({ name, about: description });
  }

  return (
    <form
      className="popup__form"
      id="edit-profile-form"
      name="edit-profile-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <input
        className={getInputClassName("popup__input popup__input_type_name", "name")}
        id="name-input"
        name="name"
        placeholder="Nombre"
        required
        minLength={2}
        maxLength={30}
        type="text"
        value={name}
        onChange={handleNameChange}
      />
      <span className={getErrorClassName("name")} id="name-input-error">
        {errors.name}
      </span>
      <input
        className={getInputClassName(
          "popup__input popup__input_type_description",
          "about"
        )}
        id="description-input"
        name="about"
        placeholder="Acerca de mí"
        required
        minLength={2}
        maxLength={30}
        type="text"
        value={description}
        onChange={handleDescriptionChange}
      />
      <span className={getErrorClassName("about")} id="description-input-error">
        {errors.about}
      </span>
      <button
        className="button popup__button"
        type="submit"
        disabled={!isFormValid || isLoading}
      >
        {isLoading ? "Guardando..." : "Guardar"}
      </button>
    </form>
  );
}
