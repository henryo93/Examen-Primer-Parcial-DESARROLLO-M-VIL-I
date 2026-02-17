import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { BancoProvider } from "./src/context/BancoContext";
import Inicio from "./src/pantallas/Inicio";
import Transferencia from "./src/pantallas/Transferencia";
import Historial from "./src/pantallas/Historial";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <BancoProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Inicio" component={Inicio} />
          <Stack.Screen name="Transferencia" component={Transferencia} />
          <Stack.Screen name="Historial" component={Historial} />
        </Stack.Navigator>
      </NavigationContainer>
    </BancoProvider>
  );
}
