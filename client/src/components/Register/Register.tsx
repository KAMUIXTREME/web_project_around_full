import { useState } from "react";
import { Link } from "react-router-dom";
import { useFormValidation } from "../../hooks/useFormValidation";
import type { AuthCredentials } from "../../utils/auth";

type RegisterProps = {
  isLoading: boolean;
  onRegister: (credentials: AuthCredentials) => Promise<void>;
};

// Formulario controlado. La petición a la API no se hace aquí: el
// componente solo entrega los datos a App mediante onRegister.
export default function Register(props: RegisterProps): React.JSX.Element {
  const { isLoading, onRegister } = props;
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const {
    errors,
    isFormValid,
    validateInput,
    getInputClassName,
    getErrorClassName,
  } = useFormValidation(false);

  function handleEmailChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setEmail(event.target.value);
    validateInput(event.target);
  }

  function handlePasswordChange(
    event: React.ChangeEvent<HTMLInputElement>
  ): void {
    setPassword(event.target.value);
    validateInput(event.target);
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>): void {
    event.preventDefault();
    onRegister({ email, password });
  }

  return (
    <main className="auth page__section">
      <h1 className="auth__title">Regístrate</h1>
      <form
        className="auth__form"
        name="register-form"
        noValidate
        onSubmit={handleSubmit}
      >
        <input
          className={getInputClassName("auth__input", "email")}
          name="email"
          type="email"
          placeholder="Correo electrónico"
          autoComplete="email"
          required
          value={email}
          onChange={handleEmailChange}
        />
        <span className={getErrorClassName("email")}>{errors.email}</span>
        <input
          className={getInputClassName("auth__input", "password")}
          name="password"
          type="password"
          placeholder="Contraseña"
          autoComplete="new-password"
          required
          minLength={2}
          value={password}
          onChange={handlePasswordChange}
        />
        <span className={getErrorClassName("password")}>{errors.password}</span>
        <button
          className="auth__button"
          type="submit"
          disabled={!isFormValid || isLoading}
        >
          {isLoading ? "Registrando..." : "Regístrate"}
        </button>
      </form>
      <Link className="auth__link" to="/signin">
        ¿Ya eres miembro? Inicia sesión aquí
      </Link>
    </main>
  );
}
