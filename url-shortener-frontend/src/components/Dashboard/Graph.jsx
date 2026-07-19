import React from "react";
import dayjs from "dayjs";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip,
  Filler,
} from "chart.js";

ChartJS.register(
  BarElement,
  Tooltip,
  CategoryScale,
  LinearScale,
  Legend,
  Filler
);

const Graph = ({ graphData }) => {
  // Normalize graphData to an array of { clickDate: string, count: number }
  const normalized = (() => {
    if (!graphData) return [];
    if (Array.isArray(graphData)) {
      return graphData.map((it) => ({
        clickDate: it.clickDate,
        count: Number(it.count) || 0,
      }));
    }
    if (typeof graphData === "object") {
      // handle map-like objects: { '2025-01-01': 2, ... }
      return Object.entries(graphData).map(([key, val]) => ({
        clickDate: key,
        count: Number(val) || 0,
      }));
    }
    return [];
  })();

  const labels = normalized.map((item) => dayjs(item.clickDate).format("MMM DD, YYYY"));
  const userPerDaya = normalized.map((item) => item.count);

  const data = {
    labels:
     graphData.length > 0
        ? labels
        : ["", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    datasets: [
      {
        label: "Total Clicks",
        data:
         graphData.length > 0
            ? userPerDaya
            : [1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1],
        backgroundColor:
         graphData.length > 0 ? "#3b82f6" : "rgba(54, 162, 235, 0.1)",
        borderColor: "#1D2327",
        pointBorderColor: "red",
        fill: true,
        tension: 0.4,
        barThickness: 20,
        categoryPercentage: 1.5,
        barPercentage: 1.5,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: {
        display: true,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          // stepSize: 1,
          callback: function (value) {
            if (Number.isInteger(value)) {
              return value.toString();
            }
            return "";
          },
        },
        title: {
          display: true,
          text: "Number Of Clicks",
          font: {
            family: "Arial",
            size: 16,
            weight: "bold",
            color: "#FF0000",
          },
        },
      },
      x: {
        beginAtZero: true,
        // ticks: {
        //   stepSize: 1,
        // },
        title: {
          display: true,
          text: "Date",
          font: {
            family: "Arial",
            size: 16,
            weight: "bold",
            color: "#FF0000",
          },
        },
      },
    },
  };

  // debug: log normalized data and chart payload
  // eslint-disable-next-line no-console
  console.log("Graph normalized:", normalized, "chart data:", data);

  return (
    <div style={{ height: 300 }} className="w-full">
      <Bar className="w-full h-full" data={data} options={options}></Bar>
    </div>
  );
};

export default Graph;