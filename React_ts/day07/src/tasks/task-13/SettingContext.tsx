import { createContext, useContext, useState, type ReactNode } from "react";

const UserPreferencesContext = createContext<any>(null);
const LayoutContext = createContext<any>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState("English");
  const [sidebar, setSidebar] = useState(true);

  return (
    <UserPreferencesContext.Provider value={{ language, setLanguage }}>
      <LayoutContext.Provider value={{ sidebar, setSidebar }}>
        {children}
      </LayoutContext.Provider>
    </UserPreferencesContext.Provider>
  );
}

export const useUserPreferences = () => useContext(UserPreferencesContext);
export const useLayout = () => useContext(LayoutContext);