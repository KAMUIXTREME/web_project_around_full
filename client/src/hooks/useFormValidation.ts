import { useState } from "react";

// Validación con la API nativa del navegador: guarda el mensaje de error de
// cada campo (por su atributo name) y si el formulario completo es válido.
export function useFormValidation(initialValidity: boolean) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isFormValid, setIsFormValid] = useState<boolean>(initialValidity);

  function validateInput(input: HTMLInputElement): void {
    setErrors((previousErrors) => ({
      ...previousErrors,
      [input.name]: input.validationMessage,
    }));
    setIsFormValid(input.form?.checkValidity() ?? false);
  }

  function getInputClassName(baseClassName: string, inputName: string): string {
    return errors[inputName]
      ? `${baseClassName} popup__input_type_error`
      : baseClassName;
  }

  function getErrorClassName(inputName: string): string {
    return errors[inputName] ? "popup__error popup__error_visible" : "popup__error";
  }

  return { errors, isFormValid, validateInput, getInputClassName, getErrorClassName };
}
