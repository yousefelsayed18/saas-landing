import React, { useContext, useEffect } from "react";
import cardimg from "../../images/imge.png";
import cardimag from "../../images/image.png";
import person from "../../images/person.avif";
import Chart from "../../Chart/Chart";
import Fchart from "../../Charts/Fchart/Fchart";
import Schart from "../../Charts/Schart/Schart";
import Button from "../Button/Button";
import { ThemesContext } from "../../ThemesContext/ThemesContext";

export default function Cards() {
  const { Theme, toogleTheme, local, t, i18n, handeleLang, direction } =
    useContext(ThemesContext);

  useEffect(() => {
    i18n.changeLanguage(local);
  }, [local]);
  return (
    <>
      <div className=" cards-container">
        <div className="cardss">
          <div
            style={{ backgroundColor: Theme == "Light" ? "white" : "#161616" }}
            className="card-1"
          >
            <h4
              style={{
                color: Theme == "Light" ? "black" : "white",
                fontFamily: "sans-serif",
              }}
            >
              {Theme == "Light" ? "" : "Simple analytics"}
            </h4>
            <p
              style={{
                fontFamily: "sans-serif",
                lineHeight: "1.6",
                color: "#505052",
              }}
            >
              {t(
                "cards.Make informed decision backed by data through our anlystics tools"
              )}
            </p>
            <Schart />
          </div>
          <div
            style={{ backgroundColor: Theme == "Light" ? "white" : "#161616" }}
            className="card2"
          >
            <h4
              style={{
                color: Theme == "Light" ? "black" : "white",
                fontFamily: "sans-serif",
              }}
            >
              {Theme == "Light" ? "" : "Boosting Business"}
            </h4>
            <h4
              style={{
                color: Theme == "Light" ? "black" : "white",
                fontFamily: "sans-serif",
              }}
            >
              {Theme == "Light" ? "" : "Today and Tomorrow"}
            </h4>

            <p
              style={{
                fontFamily: "sans-serif",
                lineHeight: "1.6",
                color: "#505052",
              }}
            >
              {t(
                "cards.Bringg harmony to team expenses with budget limits and real-time monitiring . Freedom for your staff. Peace of mind for you"
              )}
            </p>

            <Fchart />
          </div>
          <div
            style={{ backgroundColor: Theme == "Light" ? "white" : "#161616" }}
            className="test"
          >
            <div>
              <h4
                style={{
                  color: Theme == "Light" ? "black" : "white",
                  fontFamily: "sans-serif",
                }}
              >
                {Theme == "Light" ? "" : "Eassy Collabrition"}
              </h4>

              <p
                style={{
                  fontFamily: "sans-serif",
                  lineHeight: "1.6",
                  color: "#505052",
                }}
              >
                {t(
                  "cards.Seamlessly collaborate with your team members like never before"
                )}
              </p>
            </div>
            <div
              style={{
                backgroundColor: Theme == "Light" ? "#f5f5f5" : "#171717",
                border: Theme == "Light" ? "#e0e0e0" : "#373938",
              }}
              className="outer-circle"
            >
              <div
                style={{
                  backgroundColor: Theme == "Light" ? "#e5eadb" : "#1A1A1A",
                  border: Theme == "Light" ? "#e0e0e0" : "#373938",
                }}
                className="inner-circle"
              >
                <div className="avatars">
                  <img src={person} alt="" />
                  <img src={person} alt="" />
                  <img src={person} alt="" />
                  <img src={person} alt="" />
                  <img src={person} alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className=" bottom-cards">
          <div
            style={{ backgroundColor: Theme == "Light" ? "white" : "#161616" }}
            className="bottomcard1"
          >
            <h4
              style={{
                color: Theme == "Light" ? "black" : "white",
                fontFamily: "sans-serif",
              }}
            >
              {Theme == "Light"
                ? ""
                : "Real-time accounting at your fingertips."}
            </h4>
            <p
              style={{
                color: "#505052",
                lineHeight: "1.7",
                fontFamily: "sans-serif",
                color: "#8D8D8D",
              }}
            >
              {t(
                "cards.Take the pain out of book keeping! Wave goodbye to mountains of paperwork and endless email reminders. There’s now a new way ofaccounting"
              )}
            </p>

            <div style={{ display: "flex", gap: "10px" }}>
              <div
                style={{
                  backgroundColor: "#F4F4F4",
                  padding: "20px",
                  width: "50%",
                  borderRadius: "10px",
                  height: "100px",
                  position: "relative",
                  top: "150px",
                  backgroundColor: Theme == "Light" ? "white" : "#1A1A1A",
                }}
                className="skeleton-card"
              >
                <h2 style={{ borderBottom: "1px solid black" }}>$3453.00</h2>
                <div
                  style={{
                    backgroundColor: Theme == "Light" ? "#c4c4c4" : "#333333",
                  }}
                  className="skeleton long"
                ></div>

                <div
                  style={{
                    backgroundColor: Theme == "Light" ? "#c4c4c4" : "#333333",
                  }}
                  className="skeleton long"
                ></div>

                <div
                  style={{
                    backgroundColor: Theme == "Light" ? "#c4c4c4" : "#333333",
                  }}
                  className="skeleton short"
                ></div>
              </div>
              <div
                style={{
                  backgroundColor: Theme == "Light" ? "white" : "#161616",
                  border: Theme == "Light" ? "0.5px white solid" : "0.1 black solid",
                }}
                className="invoice-card"
              >
                <h3 style={{ color: Theme == "Light" ? "black" : "white" }}>
                  {t("cards.Monthly Invoice")}
                </h3>

                <div className="invoice-item">
                  <div className="icon pink">
                    <i className="fa-solid fa-receipt"></i>
                  </div>

                  <div className="text-box">
                    <span
                      style={{ color: Theme == "Light" ? "black" : "white" }}
                    >
                      {t("cards.John Client_download.Pdf")}
                    </span>
                    <div
                      style={{
                        backgroundColor:
                          Theme == "Light" ? "#c4c4c4" : "#333333",
                      }}
                      className="loading-line"
                    ></div>
                  </div>

                  <i className="fa-solid fa-ellipsis-vertical dots"></i>
                </div>

                <div className="invoice-item">
                  <div className="icon blue icon-blue">
                    <i className="fa-solid fa-receipt"></i>
                  </div>

                  <div className="text-box">
                    <span
                      style={{ color: Theme == "Light" ? "black" : "white" }}
                    >
                      {t("cards.Michele Leos_download.Pdf")}
                    </span>
                    <div
                      style={{
                        backgroundColor:
                          Theme == "Light" ? "#c4c4c4" : "#333333",
                      }}
                      className="loading-line"
                    ></div>
                  </div>

                  <i className="fa-solid fa-ellipsis-vertical dots"></i>
                </div>

                <div className="invoice-item">
                  <div className="icon green icon-green">
                    <i className="fa-solid fa-receipt"></i>
                  </div>

                  <div className="text-box">
                    <span
                      style={{ color: Theme == "Light" ? "black" : "white" }}
                    >
                      {t("cards.John Smith_download.Pdf")}
                    </span>
                    <div
                      style={{
                        backgroundColor:
                          Theme == "Light" ? "#c4c4c4" : "#333333",
                      }}
                      className="loading-line"
                    ></div>
                  </div>

                  <i className="fa-solid fa-ellipsis-vertical dots"></i>
                </div>
              </div>
            </div>
          </div>
          <div style={{ backgroundColor: Theme == "Light" ? "white" : "#161616" }} className="bottomcard2">
            <h1 style={{ fontFamily: "sans-serif" }}>
              {t("cards.Optimise expense")}
            </h1>
            <h1 style={{ fontFamily: "sans-serif" }}>
              {t("cards.Management as a teame")}
            </h1>
            <p
              style={{
                lineHeight: "1.7",
                fontFamily: "sans-serif",
                color: "#8D8D8D",
              }}
            >
              {t(
                "cards.Bring harmony to team expenses with budget limits and real-time monitiring. Freedom for your staff. Peace of mind for you."
              )}
            </p>
            <div style={{ position: "relative", top: "50px" }}>
              <Button
                style={{ backgroundColor:Theme == "Light"? "black":"white", color:Theme == "Light"? "white":"black" }}
                text={t("cards.Explore more")}
                className="btn"
              ></Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
