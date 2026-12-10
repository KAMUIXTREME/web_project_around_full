import { useContext, useRef } from "react";
import { CurrentUserContext } from "../../../../../contexts/CurrentUserContext";
import { useFormValidation } from "../../../../../hooks/useFormValidation";

export default function EditAvatar(): React.JSX.Element {
  const { isLoading, handleUpdateAvatar } = useContext(CurrentUserContext);

  // Componente no controlado: el valor se lee directamente del DOM con useRef.
  const avatarRef = useRef<HTMLInputElement>(null);
  const {
    errors,
    isFormValid,
    validateInput,
    getInputClassName,
    getErrorClassName,
  } = useFormValidation(false);

  function handleAvatarInput(event: React.ChangeEvent<HTMLInputElement>): void {
    validateInput(event.target);
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>): void {
    event.preventDefault();
    handleUpdateAvatar({ avatar: avatarRef.current?.value ?? "" });
  }

  return (
    <form
      className="popup__form"
      id="edit-avatar-form"
      name="edit-avatar-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <input
        className={getInputClassName(
          "popup__input popup__input_type_avatar",
          "avatar"
        )}
        id="avatar-input"
        name="avatar"
        placeholder="Enlace a la imagen"
        required
        type="url"
        ref={avatarRef}
        onChange={handleAvatarInput}
      />
      <span className={getErrorClassName("avatar")} id="avatar-input-error">
        {errors.avatar}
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
