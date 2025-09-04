"use client";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";

export default function MonthlyMisChart({ data }: { data: Array<{ name:string; a:number; b:number; c:number }> }) {
  return (
    <div className="card p-4 h-80">
      <div className="mb-2 text-sm text-gray-500">Monthly MIS</div>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="a" />
          <Line type="monotone" dataKey="b" />
          <Line type="monotone" dataKey="c" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
