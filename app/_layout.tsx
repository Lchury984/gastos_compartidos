import { Tabs, Stack } from 'expo-router';
import 'react-native-reanimated';
import { ExpensesProvider } from '../context/ExpensesContext';
import { Ionicons } from '@expo/vector-icons';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function Layout() {
  return (
    <ExpensesProvider>
      <Tabs>
        <Tabs.Screen name="index" options={{ title: "Inicio", tabBarIcon: () => <Ionicons name="home" size={20} /> }} />
        <Tabs.Screen name="balance" options={{ title: "Balance", tabBarIcon: () => <Ionicons name="calculator" size={20} /> }} />
        <Tabs.Screen name="recibos" options={{ title: "Recibos", tabBarIcon: () => <Ionicons name="image" size={20} /> }} />
        <Tabs.Screen name="reporte" options={{ title: "Reporte", tabBarIcon: () => <Ionicons name="document-text" size={20} /> }} />
      </Tabs>
      <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
    </ExpensesProvider>
  );
}
