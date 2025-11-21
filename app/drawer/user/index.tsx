// app/drawer/user/index.tsx
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useAuth } from "../../../hooks/useAuth";

export default function UserDashboard() {
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  const stats = [
    { label: "Milk Collected Today", value: "25 Litres" },
    { label: "Pending Orders", value: 3 },
    { label: "Total Deliveries", value: 45 },
    { label: "Last Payment", value: "$120" },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>User Dashboard</Text>
      <Text style={styles.subtitle}>Welcome — view your milk collections and profile.</Text>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        {stats.map((stat, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.cardValue}>{stat.value}</Text>
            <Text style={styles.cardLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Navigation Cards */}
      <Text style={styles.sectionTitle}>Quick Links</Text>

      <TouchableOpacity
        style={styles.linkCard}
        onPress={() => router.push("/drawer/user/milkRecords")}
      >
        <Text style={styles.linkTitle}>Milk Records</Text>
        <Text style={styles.linkDesc}>View your milk collection entries.</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.linkCard}
        onPress={() => router.push("/drawer/user/profile")}
      >
        <Text style={styles.linkTitle}>Profile</Text>
        <Text style={styles.linkDesc}>View and edit your profile details.</Text>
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
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 6,
    textAlign: "center",
    color: "#0f766e",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#555",
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    width: "48%",
    padding: 16,
    marginBottom: 16,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  cardValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0f766e",
  },
  cardLabel: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
    color: "#0f766e",
  },
  linkCard: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 16,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
  },
  linkTitle: { fontSize: 16, fontWeight: "700", color: "#0f766e" },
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
