"use client";
import { ResponsiveContainer, ComposedChart, XAxis, YAxis, Tooltip, Legend, Bar, Line, CartesianGrid } from "recharts";

export default function SipBusinessChart({ data }: { data: Array<{ name:string; bar:number; line:number }> }) {
  return (
    <div className="card p-4 h-80">
      <div className="mb-2 text-sm text-gray-500">SIP Business</div>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="bar" />
          <Line type="monotone" dataKey="line" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
