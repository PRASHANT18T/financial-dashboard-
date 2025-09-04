"use client";
import { useCallback, useEffect, useState } from "react";
import MetricCard from "@/components/MetricCard";
import StatCard from "@/components/StatCard";
import TimeRange, { type Range } from "@/components/TimeRange";
import PdfButton from "@/components/PdfButton";
import ClientsBubble from "@/components/charts/ClientsBubble";
import SipBusinessChart from "@/components/charts/SipBusinessChart";
import MonthlyMisChart from "@/components/charts/MonthlyMisChart";
import { fetchOverview, fetchStats, fetchClients, fetchSip, fetchMis } from "@/lib/api";

export default function Page() {
  const [range, setRange] = useState<Range>("7d");
  const [overview, setOverview] = useState<any>();
  const [stats, setStats] = useState<any>();
  const [clients, setClients] = useState<any[]>([]);
  const [sip, setSip] = useState<any[]>([]);
  const [mis, setMis] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async (r: Range) => {
    setLoading(true);
    const [ov, st, cl, sb, ms] = await Promise.all([
      fetchOverview(r), fetchStats(r), fetchClients(r), fetchSip(r), fetchMis(r)
    ]);
    setOverview(ov); setStats(st); setClients(cl); setSip(sb); setMis(ms);
    setLoading(false);
  }, []);

  useEffect(() => { load(range); }, [range, load]);

  return (
    <div className="space-y-6" id="dashboard-root">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Financial Dashboard</h1>
        <div className="flex gap-2">
          <TimeRange onChange={setRange} />
          <PdfButton />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MetricCard title="AUM" value={overview?.aum.value ?? "--"} delta={overview?.aum.delta ?? 0} onReport={()=>alert("AUM Report placeholder")} />
        <MetricCard title="SIP" value={overview?.sip.value ?? "--"} delta={overview?.sip.delta ?? 0} onReport={()=>alert("SIP Report placeholder")} />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatCard label="Purchases" value={stats?.purchases ?? "--"} />
        <StatCard label="Redemptions" value={stats?.redemptions ?? "--"} />
        <StatCard label="Rejected Transactions" value={stats?.rejected ?? "--"} />
        <StatCard label="SIP Rejections" value={stats?.sipRejections ?? "--"} />
        <StatCard label="New SIP" value={stats?.newSip ?? "--"} />
      </div>

      {loading ? (
        <div className="card p-8 text-center">Loading charts...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <ClientsBubble data={clients} />
          <SipBusinessChart data={sip} />
          <MonthlyMisChart data={mis} />
        </div>
      )}
    </div>
  );
}
