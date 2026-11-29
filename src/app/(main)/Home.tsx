import React from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { router, type Href } from 'expo-router';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';

const menuItems: {
  title: string;
  description: string;
  icon: SymbolViewProps['name'];
  route: Href;
}[] = [
    {
      title: 'Todo List',
      description: 'Manage your daily tasks',
      icon: { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' },
      route: '/List',
    },
    {
      title: 'Details',
      description: 'View application details',
      icon: { ios: 'doc.text.fill', android: 'description', web: 'description' },
      route: '/Details',
    },
    {
      title: 'Profile',
      description: 'Manage your profile',
      icon: { ios: 'person.fill', android: 'person', web: 'person' },
      route: '/Profile',
    },
  ];

export default function Home() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Welcome Back!</Text>
      <Text style={styles.subtitle}>What would you like to do today?</Text>

      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <Pressable
            key={index}
            style={styles.card}
            onPress={() => router.push(item.route)}
          >
            <SymbolView
              name={item.icon}
              tintColor="#2563EB"
              size={30}
              style={styles.icon}
            />

            <Text style={styles.cardTitle}>{item.title}</Text>

            <Text style={styles.cardDescription}>
              {item.description}
            </Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 15,
  },
  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    marginTop: 5,
    marginBottom: 25,
  },
  menuContainer: {
    gap: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  icon: {
    fontSize: 30,
    marginBottom: 12,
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
});