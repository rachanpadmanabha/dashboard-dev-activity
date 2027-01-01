import React from "react";
import { Bar } from "react-chartjs-2";
import {
  activities,
  dates,
  dayOfMonth,
  shortDate,
  teamOnDay,
  title,
  weekday,
} from "../lib/metrics";
import { useResolvedTheme } from "../lib/theme";
import { baseOptions, css, xAxis, yAxis } from "./chartSetup";

/** Team activity per day, stacked by type. */
const TeamActivityOverTimeChart: React.FC = () => {
  const theme = useResolvedTheme();
  const base = baseOptions();

  return (
    <Bar
      key={theme}
      role="img"
      aria-label="Stacked columns of team activity for each day. The same figures are in the table below."
      data={{
        labels: dates.map((date) => [weekday(date), dayOfMonth(date)]),
        datasets: activities
          .map((a) => ({
            label: title(a),
            data: dates.map((_, i) => teamOnDay(a.key, i)),
            backgroundColor: css(a.color),
            // A surface-coloured edge separates neighbouring segments.
            borderColor: css("var(--surface)"),
            borderWidth: { top: 2 },
            borderSkipped: false as const,
            maxBarThickness: 24,
          }))
          .filter((set) => set.data.some(Boolean)),
      }}
      options={{
        ...base,
        scales: {
          x: { ...xAxis(), stacked: true },
          y: { ...yAxis(), stacked: true },
        },
        plugins: {
          tooltip: {
            ...base.plugins.tooltip,
            filter: (item) => Number(item.raw) > 0,
            callbacks: {
              title: ([item]) => (item ? shortDate(dates[item.dataIndex]) : ""),
              footer: (items) =>
                `${items.reduce((n, item) => n + Number(item.raw), 0)} in total`,
            },
          },
        },
      }}
    />
  );
};

export default TeamActivityOverTimeChart;
