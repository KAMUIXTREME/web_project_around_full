import Popup from "../Main/components/Popup/Popup";
import successIcon from "../../images/success.svg";
import failIcon from "../../images/fail.svg";

type InfoTooltipProps = {
  isOpen: boolean;
  isSuccess: boolean;
  onClose: () => void;
};

// Ventana modal con el resultado del registro o el error del inicio de
// sesión. Reutiliza el marcado de Popup.
export default function InfoTooltip(props: InfoTooltipProps): React.JSX.Element {
  const { isOpen, isSuccess, onClose } = props;

  const message = isSuccess
    ? "¡Correcto! Ya estás registrado."
    : "Uy, algo salió mal. Por favor, inténtalo de nuevo.";

  return (
    <Popup isOpen={isOpen} isTooltip onClose={onClose}>
      <img
        className="popup__tooltip-icon"
        src={isSuccess ? successIcon : failIcon}
        alt={isSuccess ? "Registro correcto" : "Error"}
      />
      <p className="popup__tooltip-message">{message}</p>
    </Popup>
  );
}
