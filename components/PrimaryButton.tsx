// components/PrimaryButton.tsx
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function PrimaryButton({ title, onPress, disabled }: any) {
  return (
    <TouchableOpacity style={[styles.btn, disabled && { opacity: 0.6 }]} onPress={onPress} disabled={disabled}>
      <Text style={styles.txt}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: '#0f766e',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  txt: { color: '#fff', fontWeight: '700' },
});
