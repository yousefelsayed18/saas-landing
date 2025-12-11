import { createContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export let ThemesContext = createContext();

export default function ThemesContextProvider(props) {

  const { t, i18n } = useTranslation();
  const [local, setlocal] = useState(localStorage.getItem("lang") || "en");
  const [Theme, setTheme] = useState(localStorage.getItem("theme") || "Light");

  const direction = local === "ar" ? "rtl" : "ltr";

  function handeleLang() {
    if (local === "en") {
      setlocal("ar");
      localStorage.setItem("lang", "ar");
    } else {
      setlocal("en");
      localStorage.setItem("lang", "en");
    }
  }

  function toogleTheme() {
    const updateTheme = Theme === "Light" ? "Dark" : "Light";
    setTheme(updateTheme);
    localStorage.setItem("theme", updateTheme);
  }

  useEffect(() => {
    i18n.changeLanguage(local);
  }, [local]);

  useEffect(() => {
    document.body.className = Theme.toLowerCase();
  }, [Theme]);

  useEffect(() => {
    document.documentElement.dir = direction;
  }, [direction]);

  return (
    <ThemesContext.Provider
      value={{ Theme, toogleTheme, local, setlocal, t, i18n, handeleLang, direction }}
    >
      {props.children}
    </ThemesContext.Provider>
  );
}
