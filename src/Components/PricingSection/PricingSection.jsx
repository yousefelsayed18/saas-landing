import React, { useContext } from "react";
import { ThemesContext } from "../../ThemesContext/ThemesContext";
import { FaTag } from "react-icons/fa";
import Button from "../Button/Button";
import { FaStarOfLife } from "react-icons/fa";

export default function PricingSection() {
  const { Theme, toogleTheme, local, t, i18n, handeleLang, direction } =
    useContext(ThemesContext);
  return (
    <>
      <div className="price-container">
        <div style={{ textAlign: "center" }}>
          <span
            style={{
              color: Theme === "Light" ? "black" : "#B8E62E",
              backgroundColor: Theme == "Light" ? "#FEFFFC" : "#171F05",
              fontFamily: "sans-serif",
              padding: "5px 8px",
              borderRadius: "20px",
              fontSize: "10px",
              border: "1px solid black",
            }}
            className=""
          >
            <FaTag />
            {t("price.Pricing")}
          </span>
          <h1 style={{ fontFamily: "sans-serif" }}>
            {t("price.Find The right plane")}
          </h1>
          <div
            style={{ width: "80%", margin: "auto", fontFamily: "sans-serif" }}
          >
            <p>
              {t(
                "price.Invest in your companys future with our comprehensive financial solution. Contact us for pricing details and see how we can help you streamline your finances and reach your business"
              )}
            </p>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: "30px",
            flexWrap: "wrap",
            justifyContent: "space-around",
          }}
        >
          <div
            style={{
              backgroundColor: Theme == "Light" ? "#F4F4F4" : "#161616",
              border: Theme == "Light" ? "1px #DCDCDC solid" : "0",
            }}
            className="price-cards"
          >
            <div style={{ textAlign: "center", fontFamily: "sans-serif" }}>
              <h3>{t("price.Basic")}</h3>
              <p
                style={{
                  fontSize: "17px",
                  fontSize: "17px",
                  color: Theme == "Light" ? "#000" : "#545557",
                }}
              >
                {t(
                  "price.Get a professional website designed according to your needs."
                )}
              </p>
              <div style={{ paddingTop: "40px" }}>
                <h2 style={{ fontSize: "30px" }}>
                  $499
                  <span style={{ fontSize: "13px" }}>/{t("price.month")}</span>
                </h2>
              </div>
            </div>

            <div
              style={{
                paddingTop: "50px",
                flexDirection: "column",
                paddingBottom: "60px",
                fontFamily: "sans-serif",
              }}
            >
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Get a fully designed Website.")}
              </h5>
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Webflow Development")}
              </h5>
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Webflow Development")}
              </h5>
            </div>
            <div style={{ textAlign: "center", paddingTop: "100px" }}>
              <Button
                style={{
                  position: "relative",
                  bottom: "10px",
                  width: "200px",
                  borderTop: "1px black solid",
                  borderLeft: "1px black solid",
                  borderRight: "1px black solid",
                  backgroundColor: Theme == "Light" ? "#FFFFFF" : "#1F1F1F",
                  color: Theme == "Light" ? "black" : "white",
                }}
                text={t("price.Get Started")}
              />
            </div>
          </div>
          <div
            style={{
              backgroundColor: Theme == "Light" ? "#F4F4F4" : "#161616",
              border: Theme == "Light" ? "1px #DCDCDC solid" : "0",
              flexDirection: "column",
              display: "flex",
              justifyContent: "space-around",
            }}
            className="price-cards"
          >
            <div style={{ position: "relative", bottom: "20px" }} dir="rtl">
              <span
                style={{
                  color: Theme === "Light" ? "#299884" : "#299884",
                  backgroundColor: Theme == "Light" ? "#112220" : "#171F05",
                  fontFamily: "sans-serif",
                  padding: "5px 10px",
                  borderRadius: "20px",
                  fontSize: "10px",
                  border: "1px solid black",
                }}
                className=""
              >
                Populer
                <FaStarOfLife size={14} color="#31d0b3" />
              </span>
            </div>
            <div style={{ textAlign: "center", fontFamily: "sans-serif" }}>
              <div style={{ position: "relative", bottom: "50px" }}>
                <h3 style={{ color: "#729F19" }}>Pro</h3>
                <p
                  style={{
                    fontSize: "17px",
                    color: Theme == "Light" ? "#000" : "#545557",
                  }}
                >
                  {t(
                    "price.Get a professional website designed according to your needs."
                  )}
                </p>
              </div>

              <div
                style={{
                  paddingTop: "40px",
                  position: "relative",
                  bottom: "47px",
                }}
              >
                <h2 style={{ fontSize: "30px" }}>
                  $499
                  <span style={{ fontSize: "13px" }}>/{t("price.month")}</span>
                </h2>
              </div>
            </div>

            <div
              style={{
                position: "relative",
                bottom: "30px",
                paddingTop: "20px",
                flexDirection: "column",
                fontFamily: "sans-serif",
              }}
            >
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Get a fully designed Website.")}
              </h5>
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Webflow Development")}
              </h5>
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Webflow Development")}
              </h5>
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Standart integrations")}
              </h5>
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Email support")}
              </h5>
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Email support")}
              </h5>
            </div>
            <div style={{ textAlign: "center", paddingTop: "30px" }}>
              <Button
                style={{
                  backgroundColor: Theme == "Light" ? "#1F1F1F" : "#ffff",
                  color: Theme == "Light" ? "white" : "black",
                  width: "200px",
                  borderTop: "1px black solid",
                  borderLeft: "1px black solid",
                  borderRight: "1px black solid",
                }}
                text={t("price.Get Started")}
              />
            </div>
          </div>
          <div
            style={{
              backgroundColor: Theme == "Light" ? "#F4F4F4" : "#161616",
              border: Theme == "Light" ? "1px #DCDCDC solid" : "0",
              flexDirection: "column",
              display: "flex",
              justifyContent: "space-around",
            }}
            className="price-cards"
          >
            <div>
              <div style={{ textAlign: "center", fontFamily: "sans-serif" }}>
                <h3 style={{ color: Theme == "Light" ? "black" : "#729F19" }}>
                  {t("price.Enterprice")}
                </h3>
                <p
                  style={{
                    fontSize: "17px",
                    fontSize: "17px",
                    color: Theme == "Light" ? "#000" : "#545557",
                  }}
                >
                  {t(
                    "price.Get a professional website designed according to your needs."
                  )}
                </p>
                <div style={{ position: "relative", top: "70px" }}>
                  <h2 style={{ fontSize: "30px" }}>
                    $999<span style={{ fontSize: "13px" }}>/month</span>
                  </h2>
                </div>
              </div>
            </div>

            <div
              style={{
                width: "200px",
                height: "320px",
                flexDirection: "column",
                fontFamily: "sans-serif",
                paddingTop: "50px",
                position: "relative",
                top: "73px",
              }}
            >
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Get a fully designed Website.")}
              </h5>
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Webflow Development")}
              </h5>
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Webflow Development")}
              </h5>
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Standart integrations")}
              </h5>
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Email support")}
              </h5>
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Email support")}
              </h5>
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Email support")}
              </h5>
              <h5>
                <i class="fa-solid fa-check"></i>
                {t("price.Email support")}
              </h5>
            </div>
            <div style={{ textAlign: "center" }}>
              <Button
                style={{
                  position: "relative",
                  bottom: "5px",
                  backgroundColor: "#A3DC2F",
                  width: "200px",
                }}
                text={t("price.Get Started")}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
