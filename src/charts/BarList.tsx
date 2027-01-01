import React from "react";

export interface BarRow {
  label: string;
  hint?: string;
  value: number;
  /** Shown instead of the bare value. */
  text?: string;
  color: string;
}

/** Labelled horizontal bars. The figures are text, so no separate table is needed. */
const BarList: React.FC<{ rows: BarRow[]; max?: number }> = ({ rows, max }) => {
  const top = max ?? Math.max(1, ...rows.map((row) => row.value));
  return (
    <ul className="space-y-3">
      {rows.map((row) => (
        <li key={row.label} title={row.hint}>
          <div className="flex justify-between gap-4">
            <span>{row.label}</span>
            <span className="tabular-nums text-ink-2">
              {row.text ?? row.value}
            </span>
          </div>
          <div className="mt-1.5 h-2 rounded-r-sm bg-sunken">
            <div
              className="h-full rounded-r-sm"
              style={{
                width: `${(row.value / top) * 100}%`,
                background: row.color,
              }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
};

export default BarList;
