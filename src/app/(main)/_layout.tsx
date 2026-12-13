import React from 'react';
import { Stack, router } from 'expo-router';
import { Pressable, Text, StyleSheet } from 'react-native';

export default function MainLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: 'center',
        headerRight: () => (
          <Pressable onPress={() => router.replace('/')}>
            <Text style={styles.logout}>Logout</Text>
          </Pressable>
        ),
      }}
    >
      <Stack.Screen
        name="Home"
        options={{ title: 'Home' }}
      />

      <Stack.Screen
        name="List"
        options={{ title: 'Todo' }}
      />

      <Stack.Screen
        name="Products"
        options={{ title: 'Products' }}
      />

      <Stack.Screen
        name="Profile"
        options={{ title: 'Profile' }}
      />

      <Stack.Screen
        name="SimpleList"
        options={{ title: 'Simple List' }}
      />

    </Stack>
  );
}

const styles = StyleSheet.create({
  logout: {
    color: '#2563EB',
    fontWeight: 'bold',
    fontSize: 15,
    paddingHorizontal: 10,
  },
});