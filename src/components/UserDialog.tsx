import React, { useEffect, useId, useRef, useState } from "react";
import { LuX } from "react-icons/lu";
import { ROLES, STATUSES } from "../lib/users";
import { User } from "../types";
import Select from "./Select";

type Draft = Omit<User, "id">;
type FieldElement = HTMLInputElement | HTMLSelectElement;

const messageFor = (field: FieldElement) => {
  if (field.name === "name") return "Enter a name";
  if (field.name === "role") return "Choose a role";
  return field.value
    ? "Enter a full email address, like name@example.com"
    : "Enter an email address";
};

const Field: React.FC<{
  label: string;
  error?: string;
  children: (props: {
    id: string;
    "aria-invalid"?: boolean;
    "aria-describedby"?: string;
  }) => React.ReactNode;
}> = ({ label, error, children }) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium">
        {label}
      </label>
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? `${id}-error` : undefined,
      })}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
};

const UserForm: React.FC<{
  user: User | null;
  onSave: (draft: Draft) => void;
  onCancel: () => void;
}> = ({ user, onSave, onCancel }) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const invalid = Array.from(
      form.querySelectorAll<FieldElement>("input, select")
    ).filter((el) => !el.validity.valid);
    if (invalid.length) {
      const next: Record<string, string> = {};
      invalid.forEach((field) => {
        next[field.name] = messageFor(field);
      });
      setErrors(next);
      invalid[0].focus();
      return;
    }
    const values = new FormData(form);
    const text = (name: string) => String(values.get(name)).trim();
    onSave({
      name: text("name"),
      email: text("email"),
      role: text("role"),
      status: text("status"),
    });
  };

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      onChange={(e) => {
        const { name } = e.target as unknown as FieldElement;
        if (errors[name]) setErrors({ ...errors, [name]: "" });
      }}
    >
      <div className="space-y-4 px-5 pb-5">
        <Field label="Name" error={errors.name}>
          {(props) => (
            <input
              {...props}
              name="name"
              type="text"
              autoComplete="off"
              required
              pattern=".*\S.*"
              defaultValue={user?.name}
              className="field"
            />
          )}
        </Field>
        <Field label="Email" error={errors.email}>
          {(props) => (
            <input
              {...props}
              name="email"
              type="email"
              autoComplete="off"
              required
              defaultValue={user?.email}
              className="field"
            />
          )}
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Role" error={errors.role}>
            {(props) => (
              <Select {...props} name="role" required defaultValue={user?.role ?? ""}>
                {!user && <option value="">Select role</option>}
                {ROLES.map((role) => (
                  <option key={role}>{role}</option>
                ))}
              </Select>
            )}
          </Field>
          <Field label="Status">
            {(props) => (
              <Select {...props} name="status" defaultValue={user?.status ?? "Active"}>
                {STATUSES.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </Select>
            )}
          </Field>
        </div>
      </div>
      <div className="flex justify-end gap-2 border-t border-line px-5 py-4">
        <button type="button" className="btn btn-quiet" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {user ? "Save changes" : "Add user"}
        </button>
      </div>
    </form>
  );
};

/**
 * Add (user is null) or edit a user. Stays mounted while closed so it can
 * animate out; change `formKey` to start the form afresh.
 */
const UserDialog: React.FC<{
  open: boolean;
  user: User | null;
  formKey: string;
  title: string;
  onSave: (draft: Draft) => void;
  onClose: () => void;
}> = ({ open, user, formKey, title, onSave, onClose }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog?.open) dialog?.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      onMouseDown={(e) => {
        // The dialog has no padding, so its own surface is only the backdrop.
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between py-3 pl-5 pr-3">
        <h2 id={titleId} className="text-lg font-semibold">
          {title}
        </h2>
        <button
          type="button"
          className="btn btn-icon"
          aria-label="Close"
          onClick={onClose}
        >
          <LuX aria-hidden="true" className="size-5" />
        </button>
      </div>
      <UserForm key={formKey} user={user} onSave={onSave} onCancel={onClose} />
    </dialog>
  );
};

export default UserDialog;
