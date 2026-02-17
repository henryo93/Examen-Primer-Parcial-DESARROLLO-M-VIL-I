import React, { useContext } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { BancoContext } from "../context/BancoContext";

export default function Inicio({ navigation }: any) {
const { saldo, depositar, transacciones } = useContext(BancoContext);

return (
<View style={styles.container}>
<Text style={styles.titulo}>BIENVENIDO</Text>

<Text style={styles.saldo}>saldo actual: lps. {saldo}</Text>

<Button title="Depositar lps.500" onPress={depositar} />

<Button
title="ir a Transferencias"
onPress={() => navigation.navigate("Transferencia")}
/>

<Button
title="ver Historial"
onPress={() => navigation.navigate("Historial")}
/>

<Text style={styles.subtitulo}>transacciones</Text>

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
titulo: { fontSize: 22, fontWeight: "bold" },
saldo: { fontSize: 18, marginVertical: 10 },
subtitulo: { marginTop: 20, fontWeight: "bold" },
});