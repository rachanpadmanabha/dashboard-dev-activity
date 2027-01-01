import { User } from "../types";

export const ROLES = ["Admin", "User", "Moderator"];
export const STATUSES = ["Active", "Inactive"];

/** The signed-in account shown in the sidebar and in Settings. */
export const CURRENT_USER_ID = 1;

export const initialUsers: User[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "User",
    status: "Inactive",
  },
  {
    id: 3,
    name: "Alice Johnson",
    email: "alice.johnson@example.com",
    role: "User",
    status: "Active",
  },
  {
    id: 4,
    name: "Bob Brown",
    email: "bob.brown@example.com",
    role: "Moderator",
    status: "Active",
  },
];
