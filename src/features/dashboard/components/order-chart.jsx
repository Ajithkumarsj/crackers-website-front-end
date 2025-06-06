import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
} from "chart.js";

Chart.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend);

const OrderChart = ({ chart }) => {
  const data = {
    labels: chart.map((row) => {
      const date = new Date(row.date);
      return date.toLocaleDateString('en-IN', { 
        month: 'short', 
        day: 'numeric' 
      });
    }),
    datasets: [
      {
        label: "Orders",
        data: chart.map((row) => row.order_count),
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59,130,246,0.1)",
        tension: 0.4,
        yAxisID: "y",
      },
      {
        label: "Total Amount",
        data: chart.map((row) => row.total_amount),
        borderColor: "#f59e0b",
        backgroundColor: "rgba(245,158,11,0.1)",
        tension: 0.4,
        yAxisID: "y1",
      },
    ],
  };

  const options = {
    responsive: true,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: {
        labels: {
          font: { family: "inherit" },
          color: "#1E293B"
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Orders",
          color: "#1E293B"
        },
        ticks: {
          color: "#64748B"
        }
      },
      y1: {
        beginAtZero: true,
        position: "right",
        grid: { drawOnChartArea: false },
        title: {
          display: true,
          text: "Amount (₹)",
          color: "#1E293B"
        },
        ticks: {
          color: "#64748B",
          callback: function(value) {
            return new Intl.NumberFormat('en-IN', {
              style: 'currency',
              currency: 'INR',
              minimumFractionDigits: 0,
            }).format(value);
          },
        }
      },
      x: {
        ticks: {
          color: "#64748B"
        }
      }
    },
  };

  return (
    <div className="bg-headerBg rounded-lg shadow p-6 mt-6">
      <h3 className="text-lg font-semibold mb-4 text-dropdownTextPrimary">
        Orders & Amount (Last 7 Days)
      </h3>
      <Line data={data} options={options} />
    </div>
  );
};

export default OrderChart;
