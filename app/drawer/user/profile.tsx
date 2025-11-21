// app/drawer/user/profile.tsx
import React from 'react';
import { Text, View } from 'react-native';
import { useAuth } from '../../../hooks/useAuth';

export default function Profile() {
  const { user } = useAuth();
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontWeight: '700', fontSize: 18 }}>My Profile</Text>
      <Text>Name: {user?.name}</Text>
      <Text>Role: {user?.role}</Text>
    </View>
  );
}
