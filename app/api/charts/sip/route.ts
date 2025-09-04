import { NextResponse } from "next/server";

function series(mult:number) {
  const labels = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  return labels.map((name, i) => ({
    name,
    bar: Math.round(200*mult + Math.sin(i)*60 + i*10),
    line: Math.round(180*mult + Math.cos(i)*40 + i*12)
  }));
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const range = searchParams.get("range") || "7d";
  const mult = { "3d": .8, "7d": 1, "10d": 1.1, "30d": 1.4 }[range as keyof any] ?? 1;
  return NextResponse.json(series(mult));
}
