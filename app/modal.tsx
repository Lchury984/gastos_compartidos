import { View, TextInput, Button, Text, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { useExpenses } from '../context/ExpensesContext';
import { useRouter } from 'expo-router';
import uuid from 'react-native-uuid';

export default function ModalScreen() {
  const { addExpense } = useExpenses();
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [payer, setPayer] = useState('Juan');
  const [photo, setPhoto] = useState(null);
  const router = useRouter();

  const pickImage = async () => {
    const result = await ImagePicker.launchCameraAsync({ quality: 0.5 });
    if (!result.canceled) setPhoto(result.assets[0].uri);
  };

  const saveExpense = () => {
    if (!photo) return Alert.alert('Error', 'Debes tomar una foto del recibo');
    const newExpense = {
      id: uuid.v4(),
      description,
      amount: parseFloat(amount),
      payer,
      participants: ['Juan', 'María', 'Pedro'],
      photo,
      date: new Date().toISOString()
    };
    addExpense(newExpense);
    router.back();
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput placeholder="Descripción" value={description} onChangeText={setDescription} style={{ borderWidth: 1, marginBottom: 10 }} />
      <TextInput placeholder="Monto" value={amount} onChangeText={setAmount} keyboardType="numeric" style={{ borderWidth: 1, marginBottom: 10 }} />
      <Button title="Tomar Foto del Recibo" onPress={pickImage} />
      {photo && <Image source={{ uri: photo }} style={{ width: 200, height: 200, marginVertical: 10 }} />}
      <Button title="Guardar Gasto" onPress={saveExpense} />
    </View>
  );
}
