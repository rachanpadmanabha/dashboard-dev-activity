import React from "react";
import { people } from "../lib/metrics";
import BarList from "./BarList";

const CodeReviewDistributionChart: React.FC = () => (
  <BarList
    rows={people
      .map((p) => ({
        label: p.name,
        hint: p.email,
        value: p.totals["PR Reviewed"] ?? 0,
        color: "var(--act-reviewed)",
      }))
      .sort((a, b) => b.value - a.value)}
  />
);

export default CodeReviewDistributionChart;
