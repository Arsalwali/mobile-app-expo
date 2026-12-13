
import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Counter() {
  const [counter, setCounter] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Counter</Text>
      <Text style={styles.count}>{counter}</Text>
      <View style={styles.buttons}>
        <Button
          title="Increment +"
          onPress={() => setCounter(counter + 1)}
        />
        <Button
          title="Decrement -"
          onPress={() => setCounter(counter - 1)}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  count: {
    fontSize: 50,
    marginBottom: 30,
  },

  buttons: {
    gap: 15,
    width: 200,
  },
});
