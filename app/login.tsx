import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  View
} from "react-native";
import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";
import { useAuth } from "../hooks/useAuth";

export default function LoginScreen() {
  const [usernameOrMobile, setUsernameOrMobile] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const doLogin = async () => {
    try {
      const user = await login(usernameOrMobile, password);

      if (user.role === "ADMIN") {
        router.replace("/drawer/admin");
      } else {
        router.replace("/drawer/user");
      }
    } catch (e: any) {
      Alert.alert("Login failed", e.message || "Invalid credentials");
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/cow.png")}
        style={styles.logoImage}
      />

      <Text style={styles.logo}>Dairy Management</Text>
      <Text style={styles.title}>Login to Continue</Text>

      <InputField
        placeholder="Username or Mobile Number"
        value={usernameOrMobile}
        onChangeText={setUsernameOrMobile}
        keyboardType="default"
      />

      <InputField
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secure
      />

      <PrimaryButton title="Login" onPress={doLogin} />

      <Text style={styles.hint}>
        Use admin/admin123 or your created user login.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  logoImage: {
    width: 120,
    height: 120,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 20,
  },
  logo: {
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 12,
    color: "#0f766e",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 18,
  },
  hint: { marginTop: 14, color: "#666", textAlign: "center" },
});
