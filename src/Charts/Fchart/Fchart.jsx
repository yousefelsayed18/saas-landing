import React, { useContext } from "react";
import { Line } from "react-chartjs-2";
import { ThemesContext } from "../../ThemesContext/ThemesContext";

export default function Fchart() {
  const { Theme } = useContext(ThemesContext);

  const data = {
    labels: ["", "", "", "", "", "", "", "", "", "", "", ""], // لإخفاء الأرقام
    datasets: [
      {
        label: "Main Line",
        data: [4, 6, 5, 7, 5, 4, 6, 5, 8, 7, 9, 8],
        borderColor: "#1E56D9", // الأزرق
        borderWidth: 2,
        fill: false,
        tension: 0.4,
        pointRadius: 0, // بدون نقاط
      },
      {
        label: "Dashed Line",
        data: [3, 4, 6, 5, 4, 5, 4, 6, 7, 6, 5, 4],
        borderColor: "#848484",
        borderWidth: 2,
        borderDash: [6, 6], // الخط المنقّط
        fill: false,
        tension: 0.4,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        display: false, // إخفاء محاور Y
        grid: { display: false },
      },
      x: {
        display: false, // إخفاء محاور X
        grid: { display: false },
      },
    },
    layout: {
      padding: { top: 20, bottom: 10 },
    },
  };

  return (
    <div
      style={{
        backgroundColor: Theme === "Light" ? "#F7F7F7" : "#1A1A1A",
        padding: "20px",
        borderRadius: "12px",
      }}
    >
      <Line data={data} options={options} />
    </div>
  );
}
