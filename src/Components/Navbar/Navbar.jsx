import React, { useContext, useEffect, useState } from "react";
import logo from "../../images/logo.png";
import { Link } from "react-router-dom";
import { ThemesContext } from "../../ThemesContext/ThemesContext";
import { MdMenu, MdClose } from "react-icons/md";
import Button from "../Button/Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { Theme, toogleTheme, local, t, i18n, handeleLang, direction } =
    useContext(ThemesContext);

  useEffect(() => {
    i18n.changeLanguage(local);
  }, [local]);

  return (
    <>
      <nav
        style={{
          backgroundColor: Theme === "Light" ? "white" : "black",
          boxShadow: "none",
        }}
        dir={direction}
        className="navbar"
      >
        <div className="logo">
          <Link style={{ textDecoration: "none" }} to={"/"}>
            <img src={logo} alt="FinBiz Logo" />
            <span style={{ color: Theme === "Light" ? "black" : "#E5E5E5" }}>
              FinBiz
            </span>
          </Link>
        </div>

        <ul className={`nav-links ${open ? "show" : ""}`}>
          <Link style={{ textDecoration: "none" }} to={"product"}>
            <li style={{ color: Theme === "Light" ? "black" : "#CCCCCC" }}>
              {t("navbar.Product")}
            </li>
          </Link>

          <Link style={{ textDecoration: "none" }} to={"pages"}>
            <li style={{ color: Theme === "Light" ? "black" : "#CCCCCC" }}>
              {t("navbar.Pages")}
            </li>
          </Link>

          <Link style={{ textDecoration: "none" }} to={"integrations"}>
            <li style={{ color: Theme === "Light" ? "black" : "#CCCCCC" }}>
              {t("navbar.Integrations")}
            </li>
          </Link>

          <Link style={{ textDecoration: "none" }} to={"blog"}>
            <li style={{ color: Theme === "Light" ? "black" : "#CCCCCC" }}>
              {t("navbar.Blog")}
            </li>
          </Link>

          <Link style={{ textDecoration: "none" }} to={"pricing"}>
            <li style={{ color: Theme === "Light" ? "black" : "#CCCCCC" }}>
              {t("navbar.Pricing")}
            </li>
          </Link>
        </ul>

        <div className="dark-light">
          <Button
            text={local === "en" ? "Arabic" : "انجليزي"}
            onClick={handeleLang}
          />

          <Button text={t(`navbar.${Theme}`)} onClick={toogleTheme} />
        </div>

        <button
          style={{
            color: Theme === "Light" ? "black" : "white",
            backgroundColor: Theme === "Light" ? "white" : "black",
          }}
          className="menu-btn"
          onClick={() => setOpen(!open)}
        >
          {open ? <MdClose size={25} /> : <MdMenu size={25} />}
        </button>
      </nav>
    </>
  );
}
