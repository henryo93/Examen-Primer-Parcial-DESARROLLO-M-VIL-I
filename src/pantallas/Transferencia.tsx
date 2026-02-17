import React, { useState, useContext } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";
import { BancoContext } from "../context/BancoContext";

export default function Transferencia() {
const { transferir } = useContext(BancoContext);
const [cuenta, setCuenta] = useState("");
const [nombre, setNombre] = useState("");
const [monto, setMonto] = useState("");

const hacerTransferencia = () => {
const montoNumero = Number(monto);
if (!transferir(montoNumero)) {
Alert.alert("ERROR", "no cuenta con saldo suficiente para terminar la transaccion");
return;
}
Alert.alert("EXITO", "Transferencia realizada exitosamente");
setCuenta("");
setNombre("");
setMonto("");
};
return (
<View style={styles.container}>
<Text>numero de cuenta</Text>
<TextInput style={styles.input} value={cuenta} onChangeText={setCuenta} />
<Text>nombre destinatario</Text>
<TextInput style={styles.input} value={nombre} onChangeText={setNombre} />

<Text>monto total</Text>
<TextInput
style={styles.input}
keyboardType="numeric"
value={monto}
onChangeText={setMonto}
/>
<Button title="Transferir Saldo" onPress={hacerTransferencia} />
</View>
);
}

const styles = StyleSheet.create({
container: { flex: 1, padding: 20 },
input: { borderWidth: 1, marginBottom: 10, padding: 8 },
});
