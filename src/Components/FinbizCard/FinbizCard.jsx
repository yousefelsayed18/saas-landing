import React, { useContext } from "react";
import Button from "../Button/Button";
import card from "../../images/card.png";
import { ThemesContext } from "../../ThemesContext/ThemesContext";

export default function FinbizCard() {
  const { Theme, t, direction } = useContext(ThemesContext);

  return (
    <>
      <div style={{backgroundColor:Theme == "Light"?"#FFFF":"#1D1C20"}} className="finbiz-container">
        <div className="card-content">
          <p
            style={{
              fontSize: "50px",
              fontFamily: "sans-serif",
              fontWeight: "bold",
              lineHeight: "1.4",
            }}
          >
            {t('finbiz.Let’s Upgrade your finances experience')}
          </p>
          <div className="card-buttons">
            <Button
              style={{
                backgroundColor: "#A3DC2F",
                color: "black",
                fontSize: "10px",
              }}
              className={"btn"}
              text={t("finbiz.Request Demo")}
            ></Button>
            <Button
              style={{
                backgroundColor:Theme == "Light" ? "black":"white",
                color:Theme == "Light"?"white": "black",
                fontSize: "10px",
              }}
              className={"btn"}
              text={t("finbiz.Watch Video")}
            ></Button>
          </div>
        </div>
        <div className="card-img">
          <img src={card} alt="" />
        </div>
      </div>
    </>
  );
}
