// app/drawer/user/milkRecords.tsx
import React from 'react';
import { Text, View } from 'react-native';

export default function MilkRecords() {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontWeight: '700', fontSize: 18 }}>Milk Records</Text>
      <Text>List of milk entries for logged-in user.</Text>
    </View>
  );
}
