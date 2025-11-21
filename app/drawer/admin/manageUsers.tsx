import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useAuth, UserType } from "../../../hooks/useAuth";

export default function ManageUsers() {
  const { users } = useAuth();
  const router = useRouter();
  const [normalUsers, setNormalUsers] = useState<UserType[]>([]);

  useEffect(() => {
    if (users) {
      const filtered = users.filter((u) => u.role === "USER");
      setNormalUsers(filtered);
    }
  }, [users]);

  const goToUserDashboard = (user: UserType) => {
    router.push({
      pathname: "/drawer/user",
      params: { username: user.username, fullName: user.fullName, mobile: user.mobile },
    });
  };

  return (
    <View style={styles.container}>
      {/* Header: Add User button + title */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push("/signup")}
        >
          <Text style={styles.addButtonText}>Add User</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Existing Users</Text>
      </View>

      <FlatList
        data={normalUsers}
        keyExtractor={(item) => item.username}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.userItem}
            onPress={() => goToUserDashboard(item)}
          >
            <Text style={styles.userName}>{item.fullName || item.username}</Text>
            <Text style={styles.userMobile}>{item.mobile}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No users found</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { marginBottom: 20 }, // spacing for header
  title: { fontSize: 22, fontWeight: "700", marginTop: 10, color: "#0f766e" },
  addButton: {
    backgroundColor: "#0f766e",
    padding: 12,
    borderRadius: 8,
  },
  addButtonText: { color: "#fff", textAlign: "center", fontWeight: "600", fontSize: 16 },
  userItem: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#e0f2f1",
    marginBottom: 12,
  },
  userName: { fontSize: 16, fontWeight: "600", color: "#0f766e" },
  userMobile: { fontSize: 14, color: "#333", marginTop: 4 },
  emptyText: { textAlign: "center", marginTop: 50, color: "#666" },
});
