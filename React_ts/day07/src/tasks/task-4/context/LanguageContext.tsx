import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

type LangType = "guj" | "en" | "hn";
interface LanguageContextType {
  local: LangType;
  text: string;
  switchLang: (lang: LangType) => void;
}

type LangContProp = {
  children: ReactNode;
};

const LanguageContx = createContext<LanguageContextType | null>(null);
export default function LanguageContext({ children }: LangContProp) {
  const [local, setLang] = useState<LangType>("en");
  const translations = {
    guj: "તમે જેવા છો તેવા જ રહો, બાકીના બધા તો પહેલેથી જ છે",
    hn: "खुद बनो, क्योंकि बाकी सब पहले से ही किसी और के रूप में मौजूद हैं।",
    en: "Be yourself, everyone else is already taken",
  };

  let text = translations[local];
  function switchLang(lang: LangType) {
    setLang(lang);
  }

  return (
    <div>
      <LanguageContx.Provider value={{ local, text, switchLang }}>
        {children}
      </LanguageContx.Provider>
    </div>
  );
}

export function useLangContx() {
  const context = useContext(LanguageContx);
  if (!context) throw new Error("context is outside the provider class");
  return context;
}
