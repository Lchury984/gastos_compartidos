import { View, Button, Text } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { useExpenses } from '../context/ExpensesContext';
import { calculateBalances } from '../utils/calculateBalances';

export default function Reporte() {
  const { expenses } = useExpenses();
  const balances = calculateBalances(expenses);

  const generatePDF = async () => {
    const html = `
      <h1>Reporte de Gastos</h1>
      <ul>
        ${expenses.map(e => `<li>${e.description}: $${e.amount} - ${e.payer}</li>`).join('')}
      </ul>
      <h2>Balances</h2>
      <p>${balances.join('<br/>')}</p>
    `;
    const file = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(file.uri);
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Button title="Generar PDF" onPress={generatePDF} />
    </View>
  );
}
