import React, { useContext } from "react";
import { View, Text, StyleSheet } from "react-native";
import { BancoContext } from "../context/BancoContext";

export default function Historial() {
  const { transacciones } = useContext(BancoContext);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        total de transacciones: {transacciones.length}
      </Text>

      <View>
        {transacciones.map((transaccion) => (
          <Text key={transaccion.id}>• {transaccion.descripcion}</Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  titulo: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
});
