"use client";
import { ResponsiveContainer, ScatterChart, CartesianGrid, XAxis, YAxis, Tooltip, Scatter, ZAxis } from "recharts";

export default function ClientsBubble({ data }: { data: Array<{ x:number; y:number; z:number; name:string }> }) {
  return (
    <div className="card p-4 h-80">
      <div className="mb-2 text-sm text-gray-500">Clients</div>
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="x" name="Clients" />
          <YAxis dataKey="y" name="AUM" />
          <ZAxis dataKey="z" range={[60, 400]} />
          <Tooltip cursor={{ strokeDasharray: "3 3" }} />
          <Scatter data={data} />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
