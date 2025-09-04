import { NextResponse } from "next/server";

function series(mult:number) {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return months.map((name, i) => ({
    name,
    a: Math.round(100*mult + Math.sin(i/2)*50 + i*5),
    b: Math.round(120*mult + Math.cos(i/2)*40 + i*4),
    c: Math.round(90*mult + Math.sin(i/3)*30 + i*6),
  }));
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const range = searchParams.get("range") || "7d";
  const mult = { "3d": .9, "7d": 1, "10d": 1.05, "30d": 1.2 }[range as keyof any] ?? 1;
  return NextResponse.json(series(mult));
}
