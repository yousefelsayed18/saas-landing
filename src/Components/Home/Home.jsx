import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import i18n from "../../i18n";
import Header from "../Header/Header";
import Chart from "../../Chart/Chart";
import ChartSection from "../ChartSection/ChartSection";
import Cards from "../Cards/Cards";
import Slider from "../Slider/Slider";
import PricingSection from "../PricingSection/PricingSection";
import FinbizCard from "../FinbizCard/FinbizCard";

export default function Home() {
  const { t, i18n } = useTranslation();
  const [local, setlocal] = useState("en");
  function handeleLang() {
    if (local == "en") {
      setlocal("ar");
      i18n.changeLanguage("ar");
    } else {
      setlocal("en");
      i18n.changeLanguage("en");
    }
  }
  useEffect(() => {
    i18n.changeLanguage(local);
  }, []);

  return (
    <>
      <Header />
      <ChartSection />
      <Cards/>
      <Slider/>
      <PricingSection/>
      <FinbizCard/>
    </>
  );
}
