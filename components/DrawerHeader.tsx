// components/DrawerHeader.tsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function DrawerHeader({ title, subtitle }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.avatar} />
      <View>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.sub}>{subtitle}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', gap: 12, alignItems: 'center', padding: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#0f766e' },
  title: { fontWeight: '700' },
  sub: { color: '#666' },
});
