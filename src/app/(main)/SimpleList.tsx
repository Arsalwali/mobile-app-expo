import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from 'react-native';

export default function TodoList() {

  const [todo, setTodo] = useState('');
  const [todos, setTodos] = useState([{ id: 1, name: 'Milk' }, { id: 2, name: 'Bread' },]);

  const addTodo = () => {
    if (todo.trim() === '') return;

    setTodos([...todos, { id: todos.length + 1, name: todo }]);

    setTodo('');
  };

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>My Todo List</Text>

      <View style={styles.inputContainer}>

        <TextInput
          style={styles.input}
          placeholder="Enter a task..."
          value={todo}
          onChangeText={setTodo}
        />
        <TouchableOpacity
          style={styles.addButton}
          onPress={addTodo}
        >
          <Text style={styles.buttonText}>Add</Text>
        </TouchableOpacity>

      </View>

      <FlatList
        data={todos}
        renderItem={(x) => (
          <Text style={styles.todoItem}>{x.item.name}</Text>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 40,
    backgroundColor: '#f5f5f5'
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
  },
  addButton: {
    backgroundColor: 'blue',
    padding: 12,
    marginLeft: 10,
    borderRadius: 8
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold'
  },
  todoItem: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    fontSize: 16
  }
});