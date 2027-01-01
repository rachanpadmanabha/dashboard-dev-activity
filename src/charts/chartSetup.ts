import {
  BarController,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";

ChartJS.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip
);
ChartJS.defaults.font.family = '"IBM Plex Sans", system-ui, sans-serif';
ChartJS.defaults.font.size = 12;
ChartJS.defaults.animation = false;

/** Canvas can't read CSS variables, so resolve them for the current theme. */
export const css = (value: string) => {
  const name = value.match(/^var\((--[\w-]+)\)$/)?.[1];
  return name
    ? getComputedStyle(document.documentElement).getPropertyValue(name).trim()
    : value;
};

export const baseOptions = () => ({
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: "index" as const, intersect: false },
  plugins: {
    tooltip: {
      backgroundColor: css("var(--rail-raised)"),
      titleColor: css("var(--rail-ink)"),
      bodyColor: css("var(--rail-ink)"),
      footerColor: css("var(--rail-ink)"),
      padding: 10,
      cornerRadius: 6,
      boxWidth: 8,
      boxHeight: 8,
      boxPadding: 6,
    },
  },
});

export const xAxis = () => ({
  grid: { display: false },
  border: { color: css("var(--control)") },
  ticks: { color: css("var(--ink-2)"), maxRotation: 0 },
});

export const yAxis = () => ({
  beginAtZero: true,
  border: { display: false },
  grid: { color: css("var(--line)"), drawTicks: false },
  ticks: {
    color: css("var(--ink-2)"),
    maxTicksLimit: 5,
    precision: 0,
    padding: 8,
  },
});
