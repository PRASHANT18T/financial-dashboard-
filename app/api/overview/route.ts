import { NextResponse } from "next/server";

const base = {
  "3d": { aum: { value: "₹12.4Cr", delta: 0.8 }, sip: { value: "₹4.1L", delta: 1.2 } },
  "7d": { aum: { value: "₹12.1Cr", delta: 1.6 }, sip: { value: "₹3.9L", delta: -0.4 } },
  "10d": { aum: { value: "₹11.9Cr", delta: -0.5 }, sip: { value: "₹3.7L", delta: -1.1 } },
  "30d": { aum: { value: "₹11.2Cr", delta: 2.3 }, sip: { value: "₹3.3L", delta: 2.9 } }
} as const;

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const range = (searchParams.get("range") || "7d") as keyof typeof base;
  return NextResponse.json(base[range]);
}
