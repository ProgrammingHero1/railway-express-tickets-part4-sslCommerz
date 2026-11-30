import userRepository, { type PublicUser } from "./user.repository.ts";
import { ROLES, type Role } from "./user.model.ts";

export type ChangeRoleResult =
  | { status: "updated"; user: PublicUser }
  | { status: "invalid_role" }
  | { status: "not_found" };

function isRole(value: unknown): value is Role {
  return (
    typeof value === "string" && (ROLES as readonly string[]).includes(value)
  );
}

const listUsers = (): Promise<PublicUser[]> => userRepository.listUsers();

const changeRole = async (
  userId: string,
  role: unknown
): Promise<ChangeRoleResult> => {
  if (!isRole(role)) {
    return { status: "invalid_role" };
  }

  const user = await userRepository.updateRole(userId, role);
  if (!user) {
    return { status: "not_found" };
  }

  return { status: "updated", user };
};

export default {
  listUsers,
  changeRole,
};
