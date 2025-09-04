import { NextResponse } from "next/server";

function gen(seed:number) {
  const rand = (n:number) => Math.floor((Math.sin(seed++)+1)*5000)%n;
  return Array.from({length: 12}).map((_,i) => ({
    x: i*10 + rand(20),
    y: i*5 + rand(30),
    z: 5 + rand(15),
    name: "C"+i
  }));
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const range = searchParams.get("range") || "7d";
  const data = gen(range.length * 7);
  return NextResponse.json(data);
}
