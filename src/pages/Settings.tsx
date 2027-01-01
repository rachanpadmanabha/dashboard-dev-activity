import React, { useState } from "react";
import { Link } from "react-router-dom";
import { LuMonitor, LuMoon, LuSun } from "react-icons/lu";
import { PageHeader } from "../components/Page";
import UserDialog from "../components/UserDialog";
import { setTheme, useThemePreference } from "../lib/theme";
import { User } from "../types";

const Row: React.FC<{
  id: string;
  title: string;
  description: string;
  children: React.ReactNode;
}> = ({ id, title, description, children }) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className="grid gap-4 border-t border-line px-4 py-6 md:px-8 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-10"
  >
    <div className="max-w-prose">
      <h2 id={`${id}-title`} className="text-lg font-semibold">
        {title}
      </h2>
      <p className="mt-1 text-ink-2">{description}</p>
    </div>
    <div className="max-w-2xl">{children}</div>
  </section>
);

const themes = [
  { value: "system", label: "System", icon: LuMonitor },
  { value: "light", label: "Light", icon: LuSun },
  { value: "dark", label: "Dark", icon: LuMoon },
] as const;

const ThemePicker: React.FC = () => {
  const preference = useThemePreference();
  return (
    <fieldset className="inline-flex rounded-md border border-control p-0.5">
      <legend className="sr-only">Theme</legend>
      {themes.map(({ value, label, icon: Icon }) => (
        <label
          key={value}
          className="flex h-10 cursor-pointer items-center gap-2 rounded px-3 text-ink-2 transition-colors duration-100 hover:text-ink has-[:checked]:bg-ink has-[:checked]:font-medium has-[:checked]:text-surface has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--focus)] md:h-8"
        >
          <input
            type="radio"
            name="theme"
            className="sr-only"
            checked={preference === value}
            onChange={() => setTheme(value)}
          />
          <Icon aria-hidden="true" className="size-4" />
          {label}
        </label>
      ))}
    </fieldset>
  );
};

/** Listed so people know it is planned, but it has nothing behind it yet. */
const Unavailable: React.FC<{ action: string }> = ({ action }) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
    <button className="btn btn-quiet" disabled>
      {action}
    </button>
    <span className="text-sm text-ink-2">Not available yet</span>
  </div>
);

const about = [
  {
    to: "/activity",
    name: "Analytics",
    text: "Commits, pull requests, reviews and incidents across the team",
  },
  {
    to: "/overview",
    name: "Performance",
    text: "Who was active on each day, and who may be at risk of burnout",
  },
  {
    to: "/users",
    name: "User management",
    text: "User accounts, their roles and their status",
  },
];

interface SettingsProps {
  user: User;
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
}

const Settings: React.FC<SettingsProps> = ({ user, setUsers }) => {
  const [open, setOpen] = useState(false);
  const [edits, setEdits] = useState(0);

  return (
    <>
      <PageHeader title="Settings" />

      <Row
        id="profile"
        title="User profile"
        description="Your personal information and account details."
      >
        <dl className="mb-4 grid grid-cols-[4rem_minmax(0,1fr)] gap-x-4 gap-y-1.5">
          <dt className="text-ink-2">Name</dt>
          <dd className="break-words">{user.name}</dd>
          <dt className="text-ink-2">Email</dt>
          <dd className="break-words">{user.email}</dd>
          <dt className="text-ink-2">Role</dt>
          <dd>{user.role}</dd>
        </dl>
        <button
          className="btn btn-quiet"
          onClick={() => {
            setEdits((n) => n + 1);
            setOpen(true);
          }}
        >
          Edit profile
        </button>
      </Row>

      <Row
        id="appearance"
        title="Appearance"
        description="System follows your device. Saved in this browser."
      >
        <ThemePicker />
      </Row>

      <Row
        id="security"
        title="Security"
        description="Your password and security settings."
      >
        <Unavailable action="Manage security" />
      </Row>

      <Row
        id="language"
        title="Language"
        description="The language for the interface and notifications."
      >
        <Unavailable action="Change language" />
      </Row>

      <Row
        id="notifications"
        title="Notifications"
        description="Which alerts you get, and how."
      >
        <Unavailable action="Manage notifications" />
      </Row>

      <Row id="about" title="About" description="What this dashboard covers.">
        <ul className="space-y-3">
          {about.map(({ to, name, text }) => (
            <li key={to}>
              <Link to={to} className="link">
                {name}
              </Link>
              <p className="mt-0.5 text-ink-2">{text}</p>
            </li>
          ))}
        </ul>
        <figure className="mt-6 max-w-prose border-t border-line pt-5">
          <blockquote>
            &ldquo;This dashboard has completely transformed the way we manage
            our data. The intuitive design and powerful features make it a
            must-have tool for tracking and analyzing our team&rsquo;s
            performance. Highly recommended!&rdquo;
          </blockquote>
          <figcaption className="mt-2 text-sm text-ink-2">
            Jordan Smith, Product Manager at Innovate Ltd.
          </figcaption>
        </figure>
      </Row>

      <UserDialog
        open={open}
        user={user}
        formKey={`profile-${edits}`}
        title="Edit profile"
        onClose={() => setOpen(false)}
        onSave={(draft) => {
          setUsers((all) =>
            all.some((u) => u.id === user.id)
              ? all.map((u) => (u.id === user.id ? { ...draft, id: u.id } : u))
              : [{ ...draft, id: user.id }, ...all]
          );
          setOpen(false);
        }}
      />
    </>
  );
};

export default Settings;
