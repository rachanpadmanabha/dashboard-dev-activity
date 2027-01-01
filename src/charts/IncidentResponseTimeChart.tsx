import React from "react";
import { people } from "../lib/metrics";
import BarList from "./BarList";

/**
 * Incidents resolved per person. The source has no response times, so this
 * shows the count it does have.
 */
const IncidentResponseTimeChart: React.FC = () => (
  <BarList
    rows={people
      .map((p) => ({
        label: p.name,
        hint: p.email,
        value: p.totals["Incidents Resolved"] ?? 0,
        color: "var(--act-resolved)",
      }))
      .sort((a, b) => b.value - a.value)}
  />
);

export default IncidentResponseTimeChart;
