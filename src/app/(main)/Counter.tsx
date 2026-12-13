
import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { addBy, decrement, increment } from '../../core/slices/counterSlice';

export default function Counter() {
  const counter = useSelector((state: any) => state.counter.count);

  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Counter</Text>
      <Text style={styles.count}>{counter}</Text>
      <View style={styles.buttons}>
        <Button
          title="Increment +"
          onPress={() => dispatch(increment())}
        />
        <Button
          title="Decrement -"
          onPress={() => dispatch(decrement())}
        />

        <Button
          title="Add by 5"
          onPress={() => dispatch(addBy(5))}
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
