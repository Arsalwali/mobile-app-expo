import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import Card from '../../ui/components/Card';

const menuItems: any[] = [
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
  {
    title: 'Simple List',
    description: 'Manage your daily tasks',
    icon: { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' },
    route: '/SimpleList',
  },
];

export default function Home() {
  const { firstName } = useLocalSearchParams();
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Welcome Back! {firstName}</Text>
      <Text style={styles.subtitle}>What would you like to do today?</Text>

      <View style={styles.menuContainer}>
        {menuItems.map((item) => (
          <Card
            key={item.route}
            title={item.title}
            description={item.description}
            icon={item.icon}
            route={item.route}
          />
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



});