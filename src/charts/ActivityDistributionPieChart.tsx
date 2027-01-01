import React from "react";
import { activities, teamTotal, title } from "../lib/metrics";
import BarList from "./BarList";

/** Share of each activity type. Ranked bars, because seven pie slices can't be compared. */
const ActivityDistributionPieChart: React.FC = () => {
  const rows = activities
    .map((a) => ({ label: title(a), color: a.color, value: teamTotal(a.key) }))
    .sort((a, b) => b.value - a.value);
  const total = rows.reduce((sum, row) => sum + row.value, 0) || 1;

  return (
    <BarList
      rows={rows.map((row) => ({
        ...row,
        text: `${row.value} (${Math.round((row.value / total) * 100)}%)`,
      }))}
    />
  );
};

export default ActivityDistributionPieChart;
