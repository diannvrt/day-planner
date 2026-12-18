import React, { useState } from 'react';
import { TextInput, TouchableOpacity, Text, StyleSheet, Alert, SafeAreaView } from 'react-native';
import { saveItem } from '../utils/storage';

export default function AddScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const handleSave = async () => {
    if (!title.trim() || !value.trim()) {
      Alert.alert('Ошибка', 'Заполните все поля');
      return;
    }
    await saveItem({ id: Date.now().toString(), title: title.trim(), value: Number(value) });
    navigation.goBack();
  };
  return (
    <SafeAreaView style={styles.container}>
      <TextInput style={styles.input} placeholder="Название" value={title} onChangeText={setTitle} />
      <TextInput style={styles.input} placeholder="Значение" value={value} onChangeText={setValue} keyboardType="numeric" />
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Сохранить</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#121212' },
  input: { borderWidth: 1, borderColor: '#444', padding: 12, borderRadius: 6, color: '#fff', backgroundColor: '#1E1E1E', marginBottom: 8 },
  button: { backgroundColor: '#28A745', padding: 12, borderRadius: 6, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
