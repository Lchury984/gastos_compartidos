import { View, Text, StyleSheet, FlatList } from "react-native";
import { useExpenses } from "../context/ExpensesContext";
import { calculateBalances } from "../utils/calculateBalances";

export default function BalanceScreen() {
  const { expenses } = useExpenses();
  const balances = calculateBalances(expenses);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Balance General</Text>

      {balances.length === 0 ? (
        <Text style={styles.empty}>No hay gastos registrados todavía.</Text>
      ) : (
        <FlatList
          data={balances}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.text}>{item}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#001f3f",
  },
  card: {
    backgroundColor: "#f4f4f4",
    padding: 15,
    borderRadius: 10,
    marginVertical: 5,
  },
  text: { fontSize: 16 },
  empty: { textAlign: "center", marginTop: 40, color: "gray" },
});
