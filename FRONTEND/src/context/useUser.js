import { useContext } from "react";
import { UserContext } from "./userContextState";

export function useUser() {
  return useContext(UserContext);
}
