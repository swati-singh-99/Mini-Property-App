import { createContext, useState } from "react";
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const loginUser = (userData, token) => {
    setUser(userData);
    if(token) {
      setIsLoggedIn(true);
    }
    localStorage.setItem("token", token);
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, setUser, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};
