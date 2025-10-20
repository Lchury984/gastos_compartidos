import { View, Text, FlatList, Button, Image, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { useExpenses } from '../context/ExpensesContext';

export default function Home() {
  const { expenses } = useExpenses();

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 10, borderBottomWidth: 1 }}>
            <Text>{item.description} - ${item.amount}</Text>
            <Text>Pagado por: {item.payer}</Text>
            <Image source={{ uri: item.photo }} style={{ width: 80, height: 80 }} />
          </View>
        )}
      />
      <Link href="/modal" asChild>
        <TouchableOpacity style={{ backgroundColor: '#001f3f', padding: 10, borderRadius: 8, alignItems: 'center' }}>
          <Text style={{ color: 'white' }}>+ Agregar Gasto</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}
