import React from "react";
import { Line } from "react-chartjs-2";
import { useResolvedTheme } from "../lib/theme";
import { baseOptions, css, xAxis, yAxis } from "./chartSetup";

// Sample data for the chart
const data = [
  { name: "Monday", users: 120 },
  { name: "Tuesday", users: 210 },
  { name: "Wednesday", users: 150 },
  { name: "Thursday", users: 280 },
  { name: "Friday", users: 300 },
  { name: "Saturday", users: 200 },
  { name: "Sunday", users: 180 },
];

const UserActivityChart: React.FC = () => {
  const theme = useResolvedTheme();
  const base = baseOptions();
  const ink = css("var(--ink)");

  return (
    <Line
      key={theme}
      role="img"
      aria-label={`Users by weekday: ${data
        .map((d) => `${d.name} ${d.users}`)
        .join(", ")}.`}
      data={{
        labels: data.map((d) => d.name.slice(0, 3)),
        datasets: [
          {
            data: data.map((d) => d.users),
            borderColor: ink,
            borderWidth: 2,
            borderJoinStyle: "round",
            pointRadius: 4,
            pointHoverRadius: 6,
            pointBackgroundColor: css("var(--accent)"),
            pointHoverBackgroundColor: css("var(--accent)"),
            pointBorderColor: ink,
            pointHoverBorderColor: ink,
            pointBorderWidth: 2,
          },
        ],
      }}
      options={{
        ...base,
        scales: { x: xAxis(), y: yAxis() },
        plugins: {
          tooltip: {
            ...base.plugins.tooltip,
            displayColors: false,
            callbacks: {
              title: ([item]) => (item ? data[item.dataIndex].name : ""),
              label: (item) => `${item.raw} users`,
            },
          },
        },
      }}
    />
  );
};

export default UserActivityChart;
