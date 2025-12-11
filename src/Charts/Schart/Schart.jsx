import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement);

export default function Schart() {
  const data = {
    labels: ["", "", "", "", "", "", ""],
    datasets: [
      {
        data: [2, 3, 2.5, 4, 3.5, 5, 4],
        borderColor: "#22C5A8",
        borderWidth: 3,
        tension: 0.45,
        pointRadius: 0,
        fill: true,
        backgroundColor: "rgba(34,197,152,0.05)", // gradient خفيف
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { display: false, grid: { display: false } },
      y: { display: false, grid: { display: false } },
    },
  };

  return <Line data={data} options={options} />;
}
