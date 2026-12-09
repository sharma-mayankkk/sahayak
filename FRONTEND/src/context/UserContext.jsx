import { useState } from "react";
import { UserContext } from "./userContextState";

function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("sahayakUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const saveUser = (userData) => {
    setUser(userData);
    localStorage.setItem("sahayakUser", JSON.stringify(userData));
  };

  const clearUser = () => {
    setUser(null);
    localStorage.removeItem("sahayakUser");
  };

  return (
    <UserContext.Provider value={{ user, saveUser, clearUser }}>
      {children}
    </UserContext.Provider>
  );
}

export { UserProvider };