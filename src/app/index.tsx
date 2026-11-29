import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import TextInput from '../ui/components/TextInput';
import Button from '../ui/components/Button';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>My App</Text>
      </View>
      <View style={styles.content}>
        <TextInput placeholder={'Email'} value={email} onChangeText={setEmail} />
        <TextInput placeholder={'Password'} value={password} onChangeText={setPassword} />
        <Button title='Login' onPress={() => router.replace('/Home')} />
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
