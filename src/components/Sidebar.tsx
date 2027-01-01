import React from "react";
import { Link, NavLink } from "react-router-dom";
import {
  LuBarChart3,
  LuCalendarDays,
  LuSettings,
  LuUsers,
} from "react-icons/lu";
import { User } from "../types";

// eslint-disable-next-line react-refresh/only-export-components
export const pages = [
  { to: "/overview", label: "Overview", icon: LuCalendarDays },
  { to: "/activity", label: "Activity", icon: LuBarChart3 },
  { to: "/users", label: "Users", icon: LuUsers },
  { to: "/settings", label: "Settings", icon: LuSettings },
];

const Mark: React.FC = () => (
  <svg viewBox="0 0 16 16" className="size-6 shrink-0" aria-hidden="true">
    <path fill="var(--accent)" d="M1 1h9v4H1zM6 6h9v4H6zM1 11h4v4H1z" />
    <path fill="var(--rail-ink-2)" opacity=".45" d="M11 1h4v4h-4zM1 6h4v4H1zM6 11h9v4H6z" />
  </svg>
);

const Initials: React.FC<{ name: string }> = ({ name }) => (
  <span
    aria-hidden="true"
    className="grid size-8 shrink-0 place-items-center rounded-md bg-rail-raised text-xs font-medium text-rail-ink"
  >
    {name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase()}
  </span>
);

/** Tab bar on phones, icon rail on tablets, full sidebar on wide screens. */
const Sidebar: React.FC<{ user: User }> = ({ user }) => (
  <>
    <header className="on-rail flex h-14 items-center justify-between bg-rail px-4 text-rail-ink md:hidden">
      <Link to="/overview" className="flex items-center gap-2.5 font-medium">
        <Mark />
        Developer Activity
      </Link>
      <Link
        to="/settings#profile"
        className="grid size-11 place-items-center"
        aria-label={`Your profile, ${user.name}`}
      >
        <Initials name={user.name} />
      </Link>
    </header>

    <nav
      aria-label="Main"
      className="on-rail fixed inset-x-0 bottom-0 z-40 shrink-0 border-rail-line bg-rail pb-[env(safe-area-inset-bottom)] text-rail-ink max-md:border-t md:sticky md:top-0 md:flex md:h-dvh md:w-20 md:flex-col md:border-r md:pb-0 xl:w-60"
    >
      <Link
        to="/overview"
        className="mx-auto mt-4 hidden h-10 items-center gap-2.5 rounded-md font-medium md:flex xl:mx-3 xl:px-3"
        aria-label="Developer Activity"
      >
        <Mark />
        <span className="hidden xl:inline">Developer Activity</span>
      </Link>

      <div className="md:mt-5 md:px-2 xl:px-3">
        <ul className="grid grid-cols-4 md:flex md:flex-col md:gap-1">
          {pages.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `flex h-[3.75rem] flex-col items-center justify-center gap-1 text-xs transition-colors duration-100 focus-visible:-outline-offset-2 md:h-14 md:rounded-md xl:h-10 xl:flex-row xl:justify-start xl:gap-3 xl:px-3 xl:text-base ${
                    isActive
                      ? "font-medium text-rail-ink md:bg-rail-raised [&>svg]:text-accent"
                      : "text-rail-2 hover:text-rail-ink"
                  }`
                }
              >
                <Icon className="size-5 shrink-0 xl:size-[1.125rem]" aria-hidden="true" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <Link
        to="/settings#profile"
        className="mb-3 mt-auto hidden items-center justify-center gap-3 rounded-md p-2 transition-colors duration-100 hover:bg-rail-raised md:mx-2 md:flex xl:mx-3 xl:justify-start"
      >
        <Initials name={user.name} />
        <span className="sr-only">Your profile, </span>
        <span className="min-w-0 max-xl:sr-only">
          <span className="block truncate text-sm font-medium">{user.name}</span>
          <span className="block truncate text-xs text-rail-2">{user.email}</span>
        </span>
      </Link>
    </nav>
  </>
);

export default Sidebar;
