export type UserRole = "teacher" | "student";

export interface UserProfile {
  uid: string;
  email: string;
  role: UserRole;
  createdAt: number;
}

export interface Todo {
  id: string;
  uid: string;
  title: string;
  done: boolean;
  createdAt: number;
  updatedAt: number;
}
