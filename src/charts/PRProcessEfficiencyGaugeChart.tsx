import React from "react";
import { people, teamTotal } from "../lib/metrics";
import BarList from "./BarList";

const row = (label: string, opened = 0, merged = 0) => {
  const total = opened + merged;
  const value = total === 0 ? 0 : (merged / total) * 100;
  return {
    label,
    value,
    text: `${value.toFixed(0)}%`,
    hint: `${merged} merged, ${opened} opened`,
    color: "var(--act-merged)",
  };
};

/** Merged PRs as a share of opened plus merged. */
const PRProcessEfficiencyGaugeChart: React.FC = () => (
  <>
    <p className="mb-4 flex items-baseline gap-2">
      <span className="text-2xl font-medium">
        {row("", teamTotal("PR Open"), teamTotal("PR Merged")).text}
      </span>
      <span className="text-sm text-ink-2">
        {teamTotal("PR Merged")} merged, {teamTotal("PR Open")} opened
      </span>
    </p>
    <BarList
      max={100}
      rows={people
        .map((p) => row(p.name, p.totals["PR Open"], p.totals["PR Merged"]))
        .sort((a, b) => b.value - a.value)}
    />
  </>
);

export default PRProcessEfficiencyGaugeChart;
