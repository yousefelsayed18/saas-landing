import React, { useContext } from "react";
import Chart from "../../Chart/Chart";
import { ThemesContext } from "../../ThemesContext/ThemesContext";
import Button from "../Button/Button";

export default function ChartSection() {
  const { Theme, t, direction } = useContext(ThemesContext);

  return (
    <>
      <div
        dir={direction}
        style={{ backgroundColor: Theme === "Light" ? "#F2F2F2" : "#161616" }}
        className="all-data"
      >
        <div className="cards">
          <div
            style={{ backgroundColor: Theme === "Light" ? "#FFFF" : "#1A1A1A" }}
            className="card1"
          >
            <div className=" card1-head">
              <span>{t("chart.Total Profit")}</span>
              <span style={{ color: "green" }}>+18.23</span>
            </div>
            <div className="card1-title">
              <div>
                <h1 style={{ color: Theme === "Light" ? "black" : "white" }}>
                  $350.240
                </h1>
              </div>
              <div className="mini-bars green">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
          <div
            style={{ backgroundColor: Theme === "Light" ? "#FFFF" : "#1A1A1A" }}
            className="card1"
          >
            <div className=" card1-head">
              <span>{t("chart.Total revenue")}</span>
              <span style={{ color: "red" }}>+28.35</span>
            </div>
            <div className="card1-title">
              <div>
                <h1 style={{ color: Theme === "Light" ? "black" : "white" }}>
                  $400.690
                </h1>
              </div>
              <div className="mini-bars red">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
          <div
            style={{ backgroundColor: Theme === "Light" ? "#FFFF" : "#1A1A1A" }}
            className="  card1"
          >
            <div className=" card1-head">
              <span>{t("chart.Product Sold")}</span>
              <span style={{ color: "blue" }}>+28.35</span>
            </div>
            <div className="card1-title">
              <div>
                <h1 style={{ color: Theme === "Light" ? "black" : "white" }}>
                  $200.000
                </h1>
              </div>
              <div className="mini-bars blue">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </div>
        <div className=" columns">
          <div
            style={{ backgroundColor: Theme === "Light" ? "#FFFF" : "#1A1A1A" }}
            className="column1"
          >
            <div
              style={{
                borderBottom:
                  Theme == "Light" ? "#b2b2b2 1px solid" : "#1E1E1E 1px solid",
              }}
              className="Balance"
            >
              <span>{t("chart.Total Balance")}</span>
              <h2 style={{ color: Theme === "Light" ? "black" : "white" }}>
                $350.0
              </h2>
              <button
                style={{
                  backgroundColor: Theme === "Light" ? "#1A1A1A" : "#F2F2F2",
                  color: Theme === "Light" ? "#F2F2F2" : "#1A1A1A",
                }}
              >
                {t("chart.Transfer")}
              </button>
            </div>
            <div
              style={{
                borderBottom:
                  Theme == "Light" ? "#b2b2b2 1px solid" : "#1E1E1E 1px solid",
              }}
              className="income"
            >
              <span>{t("chart.Total income")}</span>
              <h2 style={{ color: Theme === "Light" ? "black" : "white" }}>
                $320.0
              </h2>
            </div>
            <div>
              <span>{t("chart.Total Expence")}</span>
              <h2 style={{ color: Theme === "Light" ? "black" : "white" }}>
                $220.0
              </h2>
            </div>
          </div>
          <div
            style={{ backgroundColor: Theme === "Light" ? "#FFFF" : "#1A1A1A" }}
            className="column2"
          >
            <Chart />
          </div>
          <div className="skeleton-card">
            <p style={{ color: Theme === "Light" ? "black" : "white" }}>
              {t("chart.Employee")}
            </p>
            <div
              style={{
                backgroundColor: Theme == "Light" ? "#828282" : "#1D1C20 ",
              }}
              className="skeleton short"
            ></div>
            <div
              style={{
                backgroundColor: Theme == "Light" ? "#BDBDBD" : "#4F4F4F ",
              }}
              className="skeleton long"
            ></div>

            <p style={{ color: Theme === "Light" ? "black" : "white" }}>
              {t("chart.Independent Contractor")}
            </p>
            <div
              style={{
                backgroundColor: Theme == "Light" ? "#828282" : "#1D1C20 ",
              }}
              className="skeleton short"
            ></div>
            <div
              style={{
                backgroundColor: Theme == "Light" ? "#BDBDBD" : "#4F4F4F ",
              }}
              className="skeleton long"
            ></div>

            <p style={{ color: Theme === "Light" ? "black" : "white" }}>
              {t("chart.Contracted Employee")}
            </p>
            <div
              style={{
                backgroundColor: Theme == "Light" ? "#828282" : "#1D1C20 ",
              }}
              className="skeleton short"
            ></div>
            <div
              style={{
                backgroundColor: Theme == "Light" ? "#BDBDBD" : "#4F4F4F ",
              }}
              className="skeleton long"
            ></div>

            <p style={{ color: Theme === "Light" ? "black" : "white" }}>
              {t("chart.Stakeholders")}
            </p>
            <div
              style={{
                backgroundColor: Theme == "Light" ? "#828282" : "#1D1C20 ",
              }}
              className="skeleton short"
            ></div>
            <div
              style={{
                backgroundColor: Theme == "Light" ? "#BDBDBD" : "#4F4F4F ",
              }}
              className="skeleton long"
            ></div>
          </div>
        </div>
      </div>

      <div
        style={{ width: "50%", margin: "auto" }}
        className="bg-soft-green nav-section"
      >
        <div dir={direction} className="nav-container">
          <div
            className="nav-wrapper responsive-nav"
            style={{
              backgroundColor: Theme === "Light" ? "#e6f1d0" : "#596444",
              border: Theme === "Light" ? "" : "1.5px solid #7A983D",
            }}
          >
            <span
              className="nav-item"
              style={{ color: Theme === "Light" ? "black" : "white" }}
            >
              {t("chart.Product")}
            </span>

            <span
              className="nav-item"
              style={{ color: Theme === "Light" ? "black" : "white" }}
            >
              {t("chart.Integration")}
            </span>

            <span
              className="nav-item"
              style={{ color: Theme === "Light" ? "black" : "white" }}
            >
              {t("chart.Demo")}
            </span>

            <span
              className="nav-item"
              style={{ color: Theme === "Light" ? "black" : "white" }}
            >
              {t("chart.Pricing")}
            </span>

            <Button text={t("chart.Login")} className="btn nav-btn"></Button>
          </div>
        </div>
      </div>
    </>
  );
}
