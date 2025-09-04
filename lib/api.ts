export type Overview = { aum: { value: string, delta: number }, sip: { value: string, delta: number } };
export type Stats = { purchases:number; redemptions:number; rejected:number; sipRejections:number; newSip:number };
export type Range = "3d" | "7d" | "10d" | "30d";

export async function fetchOverview(range: Range): Promise<Overview> {
  const res = await fetch(`/api/overview?range=${range}`, { cache: "no-store" });
  return res.json();
}
export async function fetchStats(range: Range): Promise<Stats> {
  const res = await fetch(`/api/stats?range=${range}`, { cache: "no-store" });
  return res.json();
}
export async function fetchClients(range: Range) {
  const res = await fetch(`/api/charts/clients?range=${range}`, { cache: "no-store" });
  return res.json();
}
export async function fetchSip(range: Range) {
  const res = await fetch(`/api/charts/sip?range=${range}`, { cache: "no-store" });
  return res.json();
}
export async function fetchMis(range: Range) {
  const res = await fetch(`/api/charts/mis?range=${range}`, { cache: "no-store" });
  return res.json();
}
