import React, { createContext, useContext, useState, useMemo } from "react";

const AuthContext = createContext({
  currentUser: null,
  setCurrentUser: () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  const logout = () => setCurrentUser(null);

  const value = useMemo(() => ({ currentUser, setCurrentUser, logout }), [currentUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);


