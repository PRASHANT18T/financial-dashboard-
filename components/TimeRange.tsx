"use client";
import { useState, useEffect } from "react";

const ranges = ["3d","7d","10d","30d"] as const;
export type Range = typeof ranges[number];

export default function TimeRange({ onChange }: { onChange: (r: Range)=>void }) {
  const [active, setActive] = useState<Range>("7d");

  useEffect(() => { onChange(active); }, [active, onChange]);

  return (
    <div className="flex gap-2">
      {ranges.map(r => (
        <button key={r}
          onClick={() => setActive(r)}
          className={`btn ${r===active ? "btn-primary" : ""}`}
        >
          {r.replace("d"," Days")}
        </button>
      ))}
    </div>
  );
}
