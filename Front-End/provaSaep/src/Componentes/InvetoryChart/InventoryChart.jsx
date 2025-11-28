import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

import estilo from "./InventoryChart.module.css";

const data = [
  { month: "Jan", entrada: 120, saida: 80 },
  { month: "Fev", entrada: 150, saida: 95 },
  { month: "Mar", entrada: 180, saida: 120 },
  { month: "Abr", entrada: 140, saida: 110 },
  { month: "Mai", entrada: 200, saida: 140 },
  { month: "Jun", entrada: 170, saida: 130 },
];

export function InventoryChart() {
  return (
    <div className={estilo.cardContainer}>
      <h3 className={estilo.cardTitulo}>Movimentação de Estoque</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e9d5ff" />
          <XAxis dataKey="month" stroke="#9333ea" />
          <YAxis stroke="#9333ea" />

          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e9d5ff",
              borderRadius: "12px",
              padding: "12px",
            }}
          />

          <Legend />

          <Bar dataKey="entrada" fill="#9333ea" radius={[8, 8, 0, 0]} name="Entrada" />
          <Bar dataKey="saida" fill="#c084fc" radius={[8, 8, 0, 0]} name="Saída" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
