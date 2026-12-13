import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import TextInput from '../ui/components/TextInput';
import Button from '../ui/components/Button';

export default function App() {
  const [email, setEmail] = useState('michaelw');
  const [password, setPassword] = useState('michaelwpass');
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleLogin = async () => {
    try {
      setLoading(true);

      const response = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        Alert.alert('Login Failed', data.message || 'Invalid credentials');
        return;
      }

      // Login successful
      // Alert.alert('Hello ', data.firstName);
      router.replace({
        pathname: '/Home',
        params: {
          firstName: data.firstName,
        },
      });

    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>My App</Text>
      </View>
      <View style={styles.content}>
        <TextInput placeholder={'Username'} value={email} onChangeText={setEmail} />
        <TextInput placeholder={'Password'} value={password} onChangeText={setPassword} />
        <Button title={loading ? 'Please wait...' : 'Login'} onPress={handleLogin} disabled={loading} />
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>Privacy Policy</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  logo: {
    margin: 10,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    margin: 10,
  },
  footer: {
    height: 200,
    margin: 10,
    alignItems: 'center',
  },
  textbox: {
    height: 50,
    borderColor: 'black',
    borderWidth: 1,
  },
  logoText: {
    fontSize: 40,
    justifyContent: 'center',
  },
  buttonContainer: {
    paddingVertical: 20,
  },
  footerText: {
    fontSize: 20,
  }
});
