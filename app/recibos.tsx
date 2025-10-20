import { useState } from "react";
import {
  View,
  Image,
  FlatList,
  TouchableOpacity,
  Modal,
  Text,
  StyleSheet,
} from "react-native";
import { useExpenses } from "../context/ExpensesContext";

export default function RecibosScreen() {
  const { expenses } = useExpenses();
  const [selected, setSelected] = useState(null);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Galería de Recibos</Text>

      {expenses.length === 0 ? (
        <Text style={styles.empty}>No hay recibos todavía.</Text>
      ) : (
        <FlatList
          data={expenses}
          numColumns={3}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => setSelected(item)}>
              <Image source={{ uri: item.photo }} style={styles.thumb} />
            </TouchableOpacity>
          )}
        />
      )}

      {/* Modal con imagen grande */}
      <Modal visible={!!selected} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {selected && (
              <>
                <Image
                  source={{ uri: selected.photo }}
                  style={{ width: 300, height: 300, borderRadius: 10 }}
                />
                <Text style={styles.modalText}>
                  Descripción: {selected.description}
                </Text>
                <Text style={styles.modalText}>Monto: ${selected.amount}</Text>
                <Text style={styles.modalText}>
                  Pagado por: {selected.payer}
                </Text>
                <TouchableOpacity
                  onPress={() => setSelected(null)}
                  style={styles.closeBtn}
                >
                  <Text style={styles.closeText}>Cerrar</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff" },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: "#001f3f",
    marginVertical: 10,
  },
  empty: { textAlign: "center", color: "gray", marginTop: 40 },
  thumb: {
    width: 100,
    height: 100,
    margin: 5,
    borderRadius: 10,
    backgroundColor: "#eee",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
  },
  modalText: { fontSize: 16, marginVertical: 5 },
  closeBtn: {
    marginTop: 10,
    backgroundColor: "#001f3f",
    padding: 10,
    borderRadius: 8,
  },
  closeText: { color: "#fff" },
});

