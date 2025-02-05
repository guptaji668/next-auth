
"use client";
import { createContext, useContext, useState } from "react";

// Create the context
const UserContext = createContext();

export const ContextDataProvider = ({ children }) => {
  const [userContextData, setUserContextData] = useState(null);

  return (
    <UserContext.Provider value={{ userContextData, setUserContextData }}>
      {children}
    </UserContext.Provider>
  );
};

// Create a custom hook to use the UserContext
export const useUserContext = () => useContext(UserContext);
