import React, { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { LuPencil, LuSearch, LuTrash2, LuUserPlus } from "react-icons/lu";
import { PageHeader } from "../components/Page";
import Select from "../components/Select";
import Toast, { ToastMessage } from "../components/Toast";
import UserDialog from "../components/UserDialog";
import { nextId } from "../lib/logic";
import { ROLES, STATUSES } from "../lib/users";
import { Filter, User } from "../types";

interface UsersProps {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
}

const Users: React.FC<UsersProps> = ({ users, setUsers }) => {
  // Search and filters live in the URL, so a filtered view can be shared.
  const [params, setParams] = useSearchParams();
  const searchTerm = params.get("q") ?? "";
  const filter: Filter = {
    role: params.get("role") ?? "",
    status: params.get("status") ?? "",
  };
  const filtering = Boolean(searchTerm || filter.role || filter.status);

  const [dialog, setDialog] = useState<{ open: boolean; user: User | null }>({
    open: false,
    user: null,
  });
  // An unfinished new user survives closing the dialog; edits start afresh.
  const [added, setAdded] = useState(0);
  const clearNextAdd = useRef(false);
  const [edits, setEdits] = useState(0);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const setParam = (name: string, value: string) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(name, value);
        else next.delete(name);
        return next;
      },
      { replace: true }
    );

  const query = searchTerm.trim().toLowerCase();
  const filteredData = users.filter(
    (user) =>
      (user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)) &&
      (filter.role === "" || user.role === filter.role) &&
      (filter.status === "" || user.status === filter.status)
  );

  const openAdd = () => {
    // Reset on the way in, so the saved form does not blank while it fades out.
    if (clearNextAdd.current) setAdded((n) => n + 1);
    clearNextAdd.current = false;
    setDialog({ open: true, user: null });
  };
  const openEdit = (user: User) => {
    setEdits((n) => n + 1);
    setDialog({ open: true, user });
  };
  const closeDialog = () => setDialog((d) => ({ ...d, open: false }));

  const save = (draft: Omit<User, "id">) => {
    const editing = dialog.user;
    if (editing) {
      setUsers((all) =>
        all.map((user) =>
          user.id === editing.id ? { ...draft, id: editing.id } : user
        )
      );
    } else {
      setUsers((all) => [...all, { ...draft, id: nextId(all) }]);
      clearNextAdd.current = true;
    }
    setToast({
      id: Date.now(),
      text: `${draft.name} ${editing ? "saved" : "added"}`,
    });
    closeDialog();
  };

  const remove = (user: User, viaKeyboard: boolean) => {
    const index = users.indexOf(user);
    setUsers((all) => all.filter((u) => u.id !== user.id));
    setToast({
      id: Date.now(),
      text: `${user.name} removed`,
      focus: viaKeyboard,
      undo: () =>
        setUsers((all) =>
          all.some((u) => u.id === user.id)
            ? all
            : [...all.slice(0, index), user, ...all.slice(index)]
        ),
    });
  };

  return (
    <>
      <PageHeader title="Users">
        <button className="btn btn-primary" onClick={openAdd}>
          <LuUserPlus aria-hidden="true" className="size-4" />
          Add user
        </button>
      </PageHeader>

      <div
        role="search"
        className="grid grid-cols-2 gap-2 border-t border-line px-4 py-3 sm:flex sm:items-center md:px-8"
      >
        <div className="relative col-span-2 sm:w-72">
          <LuSearch
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2"
          />
          <input
            type="search"
            aria-label="Search by name or email"
            placeholder="Search name or email"
            className="field pl-9"
            value={searchTerm}
            onChange={(e) => setParam("q", e.target.value)}
          />
        </div>
        <div className="sm:w-40">
          <Select
            aria-label="Role"
            value={filter.role}
            onChange={(e) => setParam("role", e.target.value)}
          >
            <option value="">All roles</option>
            {ROLES.map((role) => (
              <option key={role}>{role}</option>
            ))}
          </Select>
        </div>
        <div className="sm:w-40">
          <Select
            aria-label="Status"
            value={filter.status}
            onChange={(e) => setParam("status", e.target.value)}
          >
            <option value="">All statuses</option>
            {STATUSES.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </Select>
        </div>
        <p
          aria-live="polite"
          className="col-span-2 whitespace-nowrap text-sm tabular-nums text-ink-2 sm:ml-auto"
        >
          {filtering
            ? `${filteredData.length} of ${users.length} users`
            : `${users.length} ${users.length === 1 ? "user" : "users"}`}
        </p>
      </div>

      {filteredData.length > 0 ? (
        <table className="w-full border-y border-line">
          <thead>
            <tr className="text-left text-sm text-ink-2 [&>th]:py-2 [&>th]:font-normal">
              <th scope="col" className="pl-4 sm:w-[45%] md:pl-8 lg:w-[28%]">
                Name
              </th>
              <th scope="col" className="hidden w-[32%] px-4 lg:table-cell">
                Email
              </th>
              <th scope="col" className="hidden px-4 sm:table-cell">
                Role
              </th>
              <th scope="col" className="hidden px-4 sm:table-cell">
                Status
              </th>
              <th scope="col" className="w-px">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((user) => (
              <tr
                key={user.id}
                className="border-t border-line transition-colors duration-100 hover:bg-sunken"
              >
                <th
                  scope="row"
                  className="max-w-0 py-2.5 pl-4 text-left font-medium md:pl-8"
                >
                  <span className="block truncate">{user.name}</span>
                  <span className="block truncate text-sm font-normal text-ink-2 lg:hidden">
                    {user.email}
                  </span>
                  <span className="block text-sm font-normal text-ink-2 sm:hidden">
                    {user.role}, {user.status.toLowerCase()}
                  </span>
                </th>
                <td className="hidden max-w-0 truncate px-4 text-ink-2 lg:table-cell">
                  {user.email}
                </td>
                <td className="hidden px-4 sm:table-cell">{user.role}</td>
                <td className="hidden px-4 sm:table-cell">
                  <span
                    className={`flex items-center gap-2 ${
                      user.status === "Active" ? "" : "text-ink-2"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`size-2 rounded-full ${
                        user.status === "Active"
                          ? "bg-[var(--act-merged)]"
                          : "border border-control"
                      }`}
                    />
                    {user.status}
                  </span>
                </td>
                <td className="py-1.5 pr-2 md:pr-6">
                  <div className="flex justify-end">
                    <button
                      className="btn btn-icon"
                      aria-label={`Edit ${user.name}`}
                      title="Edit"
                      onClick={() => openEdit(user)}
                    >
                      <LuPencil aria-hidden="true" className="size-4" />
                    </button>
                    <button
                      className="btn btn-icon hover:text-danger"
                      aria-label={`Remove ${user.name}`}
                      title="Remove"
                      // Keyboard clicks report no click count.
                      onClick={(e) => remove(user, e.detail === 0)}
                    >
                      <LuTrash2 aria-hidden="true" className="size-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="border-t border-line px-4 py-16 text-center">
          <p className="font-medium">
            {filtering ? "No users match" : "No users yet"}
          </p>
          <p className="mb-4 mt-1 text-ink-2">
            {filtering
              ? "Try another name or email, or clear the filters."
              : "Add someone to give them a role."}
          </p>
          {filtering ? (
            <button
              className="btn btn-quiet"
              onClick={() => setParams({}, { replace: true })}
            >
              Clear search and filters
            </button>
          ) : (
            <button className="btn btn-quiet" onClick={openAdd}>
              Add user
            </button>
          )}
        </div>
      )}

      <UserDialog
        open={dialog.open}
        user={dialog.user}
        formKey={dialog.user ? `edit-${edits}` : `new-${added}`}
        title={dialog.user ? "Edit user" : "Add user"}
        onSave={save}
        onClose={closeDialog}
      />
      <Toast message={toast} onDismiss={() => setToast(null)} />
    </>
  );
};

export default Users;
