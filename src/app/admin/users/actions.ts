"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import {
  createManagedUser,
  disableManagedUser,
  getApiUserId,
  updateManagedUser,
  type ApiUser,
  type ManagedUser
} from "@/lib/api";

const adminRoles = ["SUPERADMIN", "ADMIN"];
const userRoles: ManagedUser["role"][] = ["SUPERADMIN", "ADMIN", "USER"];

function optionalString(value: FormDataEntryValue | null) {
  const normalized = String(value ?? "").trim();
  return normalized.length > 0 ? normalized : undefined;
}

function parseRole(value: FormDataEntryValue | null): ManagedUser["role"] {
  const role = String(value ?? "USER");
  return userRoles.includes(role as ManagedUser["role"]) ? (role as ManagedUser["role"]) : "USER";
}

async function getRequiredAdminUser(): Promise<ApiUser> {
  const session = await auth();

  if (!session?.user || !getApiUserId(session.user)) {
    redirect("/login");
  }

  if (!session.user.role || !adminRoles.includes(session.user.role)) {
    redirect("/dashboard");
  }

  return session.user;
}

function assertCanManageRole(currentUser: ApiUser, role: ManagedUser["role"]) {
  if (role === "SUPERADMIN" && currentUser.role !== "SUPERADMIN") {
    throw new Error("Apenas SUPERADMIN pode gerenciar outro SUPERADMIN.");
  }
}

export async function createUser(formData: FormData) {
  const currentUser = await getRequiredAdminUser();
  const role = parseRole(formData.get("role"));
  const password = optionalString(formData.get("password"));

  assertCanManageRole(currentUser, role);

  await createManagedUser(currentUser, {
    name: optionalString(formData.get("name")),
    email: String(formData.get("email") ?? "").trim(),
    role,
    ...(password ? { password } : {})
  });

  revalidatePath("/admin/users");
}

export async function updateUser(formData: FormData) {
  const currentUser = await getRequiredAdminUser();
  const userId = String(formData.get("userId") ?? "");
  const role = parseRole(formData.get("role"));

  assertCanManageRole(currentUser, role);

  await updateManagedUser(currentUser, userId, {
    name: optionalString(formData.get("name")) ?? null,
    email: String(formData.get("email") ?? "").trim(),
    role
  });

  revalidatePath("/admin/users");
}

export async function resetUserPassword(formData: FormData) {
  const currentUser = await getRequiredAdminUser();
  const userId = String(formData.get("userId") ?? "");
  const password = optionalString(formData.get("password"));

  if (!password) {
    throw new Error("Informe uma senha temporaria.");
  }

  await updateManagedUser(currentUser, userId, { password });
  revalidatePath("/admin/users");
}

export async function toggleUserDisabled(formData: FormData) {
  const currentUser = await getRequiredAdminUser();
  const userId = String(formData.get("userId") ?? "");
  const shouldDisable = formData.get("disabled") !== "true";

  if (shouldDisable) {
    await disableManagedUser(currentUser, userId);
  } else {
    await updateManagedUser(currentUser, userId, { disabled: false });
  }

  revalidatePath("/admin/users");
}
