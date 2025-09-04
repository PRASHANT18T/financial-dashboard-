"use client";
import React from "react";

export default function MetricCard({
  title, value, delta, onReport
}: { title: string; value: string; delta: number; onReport?: () => void }) {
  const up = delta >= 0;
  return (
    <div className="card p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <span className={up ? "badge badge-green" : "badge badge-red"}>{up ? "▲" : "▼"} {Math.abs(delta).toFixed(2)}%</span>
      </div>
      <div className="text-3xl font-semibold">{value}</div>
      <div>
        <button onClick={onReport} className="btn btn-primary">View Report</button>
      </div>
    </div>
  );
}
