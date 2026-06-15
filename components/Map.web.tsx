import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MapView({ children, style }: any) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.text}>🗺️ Map not available on web</Text>
      {children}
    </View>
  );
}

export function Marker({ children }: any) {
  return <>{children}</>;
}

export function Callout({ children }: any) {
  return <>{children}</>;
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  text: { fontSize: 16, color: '#666' },
});