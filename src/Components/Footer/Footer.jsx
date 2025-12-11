import React, { useContext } from "react";
import logo from "../../images/logo.png";
import { Link } from "react-router-dom";
import { ThemesContext } from "../../ThemesContext/ThemesContext";
import { FaTwitter, FaFacebookF, FaInstagram, FaGithub } from "react-icons/fa";

export default function Footer() {
  const { Theme, toogleTheme, local, t, i18n, handeleLang, direction } =
    useContext(ThemesContext);
  return (
    <>
      <div className="footer-container">
        <div className="inner-footer">
          <div className="footer-logo">
            <div style={{ display: "flex", alignItems: "center" }}>
              <img
                style={{ width: "30px", height: "30px" }}
                src={logo}
                alt="logo"
              />
              <span style={{ fontFamily: "sans-serif", fontWeight: "bold" }}>
                FinBiz
              </span>
            </div>
            <p style={{ color: "#A7A7A7" }}>
              {t(
                "footer.Data analysis software is a type of software tool used for data analysis and reporting"
              )}
            </p>

            <div
              className="icons-container"
              style={{ display: "flex", gap: "10px"  , textAlign:"center"}}
            >
              <span
                style={{
                  backgroundColor: Theme == "Light" ? "#ffff" : "#4B4B4B",
                }}
              >
                <FaTwitter />
              </span>
              <span style={{ backgroundColor: "#2B59FF", color: "white" }}>
                <FaFacebookF />
              </span>
              <span
                style={{
                  backgroundColor: Theme == "Light" ? "#ffff" : "#4B4B4B",
                }}
              >
                <FaInstagram />
              </span>
              <span
                style={{
                  backgroundColor: Theme == "Light" ? "#ffff" : "#4B4B4B",
                }}
              >
                <FaGithub />
              </span>
            </div>
          </div>
          <div className="footer-title">
            <div>
              <h4 style={{ fontWeight: "bold" }}>{t("footer.Company")}</h4>
              <h4 style={{ fontSize: "13px", color: "#858585" }}>
                {t("footer.Service")}
              </h4>
              <h4 style={{ fontSize: "13px", color: "#858585" }}>
                {t("footer.Resources")}
              </h4>
              <h4 style={{ fontSize: "13px", color: "#858585" }}>
                {t("footer.About us")}
              </h4>
            </div>
            <div>
              <h4 style={{ fontWeight: "bold" }}>{t('footer.Help')}</h4>
              <h4 style={{ fontSize: "13px", color: "#858585" }}>
                {t("footer.Customer Support")}
              </h4>
              <h4 style={{ fontSize: "13px", color: "#858585" }}>
                {t("footer.Terms & Conditions")}
              </h4>
              <h4 style={{ fontSize: "13px", color: "#858585" }}>
                {t("footer.Privacy Policy")}
              </h4>
            </div>
          </div>
          <div className="footer-input">
            <h3 style={{ fontFamily: "sans-serif" }}>
              {t("footer.Subscribe to Newsletter")}
            </h3>
            <div>
              <input
                style={{
                  backgroundColor:Theme == "Light"?"white":"#242424",
                  borderRadius: "5px",
                  padding: "7px",
                  border: "none",
                  width: "200px",
                  height: "25px",
                }}
                type="text"
                placeholder={t("footer.Enter email adress")}
              />
              <button
                style={{
                  width: "100px",
                  height: "40px",
                  border: "none",
                  borderRadius: "5px",
                  backgroundColor: "#A3DC2F",
                  color: "white",
                }}
                className=""
              >
                {t("footer.Join")}
              </button>
            </div>
          </div>
        </div>
        <div className="under-line"></div>
        <div className="under-footer">
          <span
            style={{
              color: "#A0A0A0",
              fontFamily: "sans-serif",
              fontSize: "13px",
            }}
          >
            {t("footer.© Copyright 2024, All Rights Reserved by FinBiz")}
          </span>
        </div>
      </div>
    </>
  );
}
