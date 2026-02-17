import React, { createContext, useState, ReactNode } from "react";

interface Transaccion {
id: string;
descripcion: string;
}

interface BancoContextProps {
saldo: number;
transacciones: Transaccion[];
depositar: () => void;
transferir: (monto: number) => boolean;
}

export const BancoContext = createContext({} as BancoContextProps);

export const BancoProvider = ({ children }: { children: ReactNode }) => {
const [saldo, setSaldo] = useState(10000);
const [transacciones, setTransacciones] = useState<Transaccion[]>([]);

const depositar = () => {
setSaldo(saldo + 500);

setTransacciones([
{
id: Date.now().toString(),
descripcion: "deposito de lps.500",
},
...transacciones,
]);
};

const transferir = (monto: number) => {
if (monto > saldo) return false;

setSaldo(saldo - monto);

setTransacciones([
{
id: Date.now().toString(),
descripcion: `transferencia de lps.${monto}`,
},
...transacciones,
]);

return true;
};

return (
<BancoContext.Provider
value={{ saldo, transacciones, depositar, transferir }}
>
{children}
</BancoContext.Provider>
);
};