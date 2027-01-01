import React, {
  createContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

interface AuthContextProp {
  children: ReactNode;
}

interface User {
  name: string;
}

interface Values {
  user: User | null;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
}
export const AuthContx = createContext<Values | null>(null);
export default function AuthContext({ children }: AuthContextProp) {
  const [user, setUser] = useState<User | null>(null);
  const isAuthenticated = user !== null
  const login = () => {
    setUser({ name: "Kavya Patel" });
  };

  const logout = () => {
    setUser(null);
  };

  const values: Values = { user, isAuthenticated, login, logout };

  return (
    <div>
      <AuthContx.Provider value={values}>{children}</AuthContx.Provider>
    </div>
  );
}
