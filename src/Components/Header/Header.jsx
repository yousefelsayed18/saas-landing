import React, { useContext } from "react";
import { ThemesContext } from "../../ThemesContext/ThemesContext";
import Button from "../Button/Button";
import person from "../../images/person.avif";

export default function Header() {
  const { Theme, t, direction } = useContext(ThemesContext);

  return (
    <>
      <div className="container" dir={direction}>
        <div
          style={{
            backgroundColor: Theme === "Light" ? "white" : "#1C1F1A",
            border: "0.5px solid #3A4F0A",
          }}
          className="tag-box"
        >
          <span className="tag-new">{t("header.new")}</span>

          <span
            style={{ color: Theme === "Light" ? "black" : "#B8E62E" }}
            className="tag-text"
          >
            {t("header.introAI")}
          </span>

          <span
            style={{ color: Theme === "Light" ? "black" : "#B8E62E" }}
            className="tag-arrow"
          >
            →
          </span>
        </div>

        <div className="header-title">
          <h1 style={{ color: Theme === "Light" ? "black" : "white" }}>
            {t("header.title1")}
          </h1>
          <h1 style={{ color: Theme === "Light" ? "black" : "white" }}>
            {t("header.title2")}
          </h1>

          <p className="desc-text">{t("header.desc1")}</p>
          <p className="desc-text">{t("header.desc2")}</p>
        </div>

        <div
          className="email-box"
          style={{
            backgroundColor: Theme === "Light" ? "white" : "#1C1F1A",
            border: Theme === "Light" ? "2px solid #f2f2f2" : "none",
          }}
        >
          <input
            type="email"
            placeholder={t("header.placeholder")}
            style={{
              backgroundColor: Theme === "Light" ? "white" : "#1C1F1A",
              color: Theme === "Light" ? "#444" : "white",
            }}
          />

          <Button
            text={t("header.demo")}
            style={{
              backgroundColor: Theme === "Light" ? "black" : "white",
              color: Theme === "Light" ? "white" : "black",
            }}
          />
        </div>

        <div className="reviews-box">
          <div className="avatars">
            <img src={person} alt="person" />
            <img src={person} alt="person" />
            <img src={person} alt="person" />
            <img src={person} alt="person" />
          </div>

          <p className="review-text">{t("header.reviewsText")}</p>
        </div>
      </div>
    </>
  );
}
