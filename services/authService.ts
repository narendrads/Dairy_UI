// services/authService.ts
import * as SecureStore from "expo-secure-store";
import { findUser } from "./userStore";

export async function loginRequest(usernameOrMobile: string, password: string) {
  const user = await findUser(usernameOrMobile, password);

  if (!user) {
    return {
      success: false,
      message: "Invalid credentials. Contact Admin."
    };
  }

  // ✅ Allow both Admin and User to log in
  // Only admin can access signup page, handled in UI

  return {
    success: true,
    token: "dummy-token",
    user,
  };
}

export async function saveSession(token: string, user: any) {
  const safeUser = {
    ...user,
    fullName: user.fullName || "",
    mobile: user.mobile || "",
  };

  await SecureStore.setItemAsync("DM_TOKEN", token);
  await SecureStore.setItemAsync("DM_USER", JSON.stringify(safeUser));
}

export async function clearSession() {
  await SecureStore.deleteItemAsync("DM_TOKEN");
  await SecureStore.deleteItemAsync("DM_USER");
}

export async function getSession() {
  const token = await SecureStore.getItemAsync("DM_TOKEN");
  const userJson = await SecureStore.getItemAsync("DM_USER");

  return { token, user: userJson ? JSON.parse(userJson) : null };
}
