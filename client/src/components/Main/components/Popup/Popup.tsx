import { useEffect } from "react";

type PopupProps = {
  title?: string;
  children: React.ReactNode;
  isOpen: boolean;
  isConfirmation?: boolean;
  isTooltip?: boolean;
  onClose: () => void;
};

export default function Popup(props: PopupProps): React.JSX.Element {
  // los hijos son el contenido de la ventana emergente
  const { title, children, isOpen, isConfirmation, isTooltip, onClose } = props;

  // Cierra la ventana emergente con la tecla Escape.
  useEffect(() => {
    function handleEscapeClose(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleEscapeClose);
    return () => document.removeEventListener("keydown", handleEscapeClose);
  }, [onClose]);

  // Cierra la ventana emergente al hacer clic en la superposición.
  function handleOverlayClick(event: React.MouseEvent<HTMLDivElement>): void {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  const contentClassName = [
    "popup__content",
    !title && !isTooltip ? "popup__content_content_image" : "",
    isTooltip ? "popup__content_type_tooltip" : "",
    isConfirmation ? "popup__content_type_confirmation" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={`popup ${isOpen ? "popup_is-opened" : ""}`}
      onClick={handleOverlayClick}
    >
      <div className={contentClassName}>
        <button
          aria-label="Cerrar ventana emergente"
          className="popup__close"
          type="button"
          onClick={onClose}
        />
        {title && <h3 className="popup__title">{title}</h3>}
        {children}
      </div>
    </div>
  );
}
