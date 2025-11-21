import AsyncStorage from "@react-native-async-storage/async-storage";

const USERS_KEY = "USERS_LIST";

// Default admin user
const defaultUsers = [
  { username: "admin", fullName: "Admin", mobile: "0000000000", password: "admin123", role: "ADMIN" },
];

// Initialize storage and ensure admin always exists
export async function initUsers() {
  try {
    const existing = await AsyncStorage.getItem(USERS_KEY);

    if (!existing) {
      await AsyncStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
      return;
    }

    const list = JSON.parse(existing);
    const adminExists = list.some((u: any) => u.username === "admin");

    if (!adminExists) {
      list.push(defaultUsers[0]);
      await AsyncStorage.setItem(USERS_KEY, JSON.stringify(list));
    }
  } catch (e) {
    console.error("initUsers error:", e);
  }
}

export async function getUsers() {
  const data = await AsyncStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
}

export async function addUser(newUser: any) {
  const users = await getUsers();
  users.push(newUser);
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export async function findUser(usernameOrMobile: string, password: string) {
  const users = await getUsers();

  return users.find(
    (u: any) =>
      (u.username === usernameOrMobile || u.mobile === usernameOrMobile) &&
      u.password === password
  );
}

// Check if user exists based on fullName + mobile
export async function checkUserExists(fullName: string, mobile: string) {
  const users = await getUsers();
  return users.some((u: any) => u.fullName === fullName || u.mobile === mobile);
}
