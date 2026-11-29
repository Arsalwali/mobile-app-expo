import React from 'react';
import { Text, Pressable, StyleSheet } from 'react-native';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { useRouter } from 'expo-router';

export default function Card(props: any) {
  const { title, icon, description, route } = props;
  const router = useRouter();

  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push(route)}
    >
      <SymbolView
        name={icon}
        tintColor="#2563EB"
        size={30}
        style={styles.icon}
      />
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDescription}>{description}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  cardDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 5,
  },
  icon: {
    fontSize: 30,
    marginBottom: 12,
  },
});