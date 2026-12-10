import { createContext } from "react";
import type { CurrentUserContextType } from "../types/types";

export const CurrentUserContext = createContext<CurrentUserContextType>(
  {} as CurrentUserContextType
);
