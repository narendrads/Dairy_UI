import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";
import { useAuth } from "../../../hooks/useAuth";

export default function AdminDashboard() {
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Admin Dashboard</Text>
      <Text style={styles.subtitle}>Welcome — you have admin access.</Text>

      {/* Navigation Links */}
      <TouchableOpacity
        style={styles.linkCard}
        onPress={() => router.push("/drawer/admin/manageUsers")}
      >
        <Text style={styles.linkTitle}>Manage Users</Text>
        <Text style={styles.linkDesc}>Create, view, and manage users.</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.linkCard}
        onPress={() => router.push("/drawer/admin/reports")}
      >
        <Text style={styles.linkTitle}>Reports</Text>
        <Text style={styles.linkDesc}>View monthly and weekly reports.</Text>
      </TouchableOpacity>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f5f5f5",
    minHeight: "100%",
  },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 6, textAlign: "center", color: "#0f766e" },
  subtitle: { fontSize: 16, textAlign: "center", color: "#555", marginBottom: 20 },

  linkCard: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 16,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  linkTitle: { fontSize: 18, fontWeight: "700", color: "#0f766e" },
  linkDesc: { fontSize: 14, color: "#555", marginTop: 4 },

  logoutBtn: {
    marginTop: 20,
    backgroundColor: "#ef4444",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: "center",
  },
  logoutText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
