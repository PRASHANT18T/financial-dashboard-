import { NextResponse } from "next/server";

const table = {
  "3d": { purchases: 124, redemptions: 78, rejected: 4, sipRejections: 2, newSip: 19 },
  "7d": { purchases: 301, redemptions: 190, rejected: 11, sipRejections: 6, newSip: 39 },
  "10d": { purchases: 410, redemptions: 260, rejected: 17, sipRejections: 9, newSip: 53 },
  "30d": { purchases: 1201, redemptions: 980, rejected: 61, sipRejections: 33, newSip: 180 },
} as const;

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const range = (searchParams.get("range") || "7d") as keyof typeof table;
  return NextResponse.json(table[range]);
}
