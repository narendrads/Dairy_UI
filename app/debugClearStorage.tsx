import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect } from "react";
import { Text, View } from "react-native";

export default function DebugClearStorage() {
  useEffect(() => {
    (async () => {
      await AsyncStorage.clear();
      console.log("🔥 AsyncStorage Cleared!");
    })();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20 }}>AsyncStorage Cleared</Text>
    </View>
  );
}
