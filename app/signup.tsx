import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";
import { useAuth } from "../hooks/useAuth";

export default function Signup() {
  const { createUser } = useAuth(); // make sure createUser is implemented in your AuthContext
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [location, setLocation] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const doSignup = async () => {
    if (!fullName || !location || !mobile || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill all fields.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    try {
      await createUser(fullName, mobile, password); // create user logic
      Alert.alert("Success", "User created successfully.");
      router.back(); // Navigate back to ManageUsers
    } catch (e: any) {
      Alert.alert("Signup failed", e.message || "Error creating user.");
    }
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Create New User</Text>

      <InputField placeholder="Full Name" value={fullName} onChangeText={setFullName} />
      <InputField placeholder="Village/Location" value={location} onChangeText={setLocation} />
      <InputField placeholder="Phone Number" value={mobile} onChangeText={setMobile} keyboardType="numeric" />
      <InputField placeholder="Password" value={password} onChangeText={setPassword} secure />
      <InputField placeholder="Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword} secure />

      <PrimaryButton title="Create User" onPress={doSignup} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  backButton: { marginBottom: 20 },
  backButtonText: { fontSize: 16, color: "#0f766e", fontWeight: "600" },
  title: { fontSize: 22, fontWeight: "700", textAlign: "center", marginBottom: 20 },
});
