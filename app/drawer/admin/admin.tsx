// app/drawer/admin.tsx
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function AdminDashboard() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Welcome Admin</Text>

      {/* Add User Button navigates to signup page */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/signup")}
      >
        <Text style={styles.buttonText}>Add User</Text>
      </TouchableOpacity>

      {/* Reports & Management */}
      <Text style={styles.sectionTitle}>Reports & Management</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("./manageUsers")}
      >
        <Text style={styles.buttonText}>Manage Users</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("./reports")}
      >
        <Text style={styles.buttonText}>View Reports</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  welcome: { fontSize: 22, fontWeight: "700", textAlign: "center", marginBottom: 20 },
  button: {
    backgroundColor: "#0f766e",
    padding: 12,
    borderRadius: 8,
    marginVertical: 8,
  },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "600", fontSize: 16 },
  sectionTitle: { marginTop: 20, fontSize: 18, fontWeight: "700", color: "#0f766e" },
});
