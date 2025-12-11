import { layouts } from "chart.js";
import React, { useContext } from "react";
import { Line } from "react-chartjs-2";
import { ThemesContext } from "../ThemesContext/ThemesContext";

export default function Chart() {
        const { Theme, t, direction } = useContext(ThemesContext);
  
  const data = {
    labels: [
      "12:00AM",
      "01:00AM",
      "02:00AM",
      "03:00AM",
      "04:00AM",
      "05:00AM",
      "06:00AM",
      "07:00AM",
      "08:00AM",
      "09:00AM",
      "10:00AM",
      "11:00AM",
    ],
    datasets: [
      {
        label: "Sales",
        data: [
          8000, 5000, 7200, 8200, 6500, 3000, 4200, 4500, 4300, 5000, 8200,
          7800,
        ],
        borderColor: "#72cebc",
        backgroundColor:Theme == "Light" ? "rgba(238, 248, 246,0.5)" :"rgba(28,33,32,0.4)" ,
        tension: 0.4,
        fill: true,
        scales: {
          y: {
            grid: { color: "#333" },
          },
          x: {
            grid: { display: false },
          },
        },
        pointStyle: "circle",
        pointRadius: [0, 0, 0, 0, 6, 0, 0, 0, 0],
        pointHitRadius: 10,
        pointHoverRadius: 1,
        pointBorderWidth: 1,
        pointBorderColor: "#4ade80",
        pointBackgroundColor: "#fff",
      },
    ],
  };

  const options = {
    responsive: true,
    layout: {
      padding: {
        top: 6, 
      },
    },
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: false,
        grace: "20%", 
        grid: {
          color: "#dcdcdc50",
        },
      },
      x: {
        grid: {
          color: "#dcdcdc50",
        },
      },
    },
  };

  return <Line data={data} options={options} />;
}
