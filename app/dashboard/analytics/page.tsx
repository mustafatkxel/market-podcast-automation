"use client";

import * as React from "react";
import { BarChart3, ExternalLink } from "lucide-react";
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { GlassCard } from "@/components/ui/glass-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { PlatformStatusBadge } from "@/components/dashboard/platform-status-badge";
import { assetMix, platformViews, processedOverTime, publishingDistribution } from "@/lib/mock-data";

const colors = ["#22d3ee", "#10b981", "#f59e0b", "#ec4899"];

export default function AnalyticsPage() {
  const mounted = React.useSyncExternalStore(
    React.useCallback((onStoreChange) => {
      const timer = window.setTimeout(onStoreChange, 0);
      return () => window.clearTimeout(timer);
    }, []),
    () => true,
    () => false
  );

  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Analytics"
        title="Simple MVP tracking for published links, exports, and manually entered performance."
        description="Keep analytics focused on processing, generated assets, publishing status, links, views, and engagement without speculative optimization."
        icon={BarChart3}
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {[
          ["Published episodes", "16", "Total live episodes"],
          ["Generated clips", "146", "Approved and draft"],
          ["Exported assets", "312", "Manual bundles included"],
          ["Published links", "42", "Across platforms"],
          ["Manual engagement", "5.6%", "Mocked average"]
        ].map(([label, value, delta], index) => (
          <StatCard key={label} label={label} value={value} delta={delta} icon={BarChart3} tone={index % 2 ? "emerald" : "cyan"} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <GlassCard className="p-5 xl:col-span-2">
          <h2 className="text-xl font-semibold text-white">Episodes Processed Over Time</h2>
          <div className="mt-5 h-72">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={processedOverTime}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip cursor={{ fill: "rgba(255,255,255,0.06)" }} contentStyle={{ background: "#020617", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 18, color: "#fff" }} />
                  <Bar dataKey="episodes" radius={[12, 12, 0, 0]} fill="#22d3ee" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full rounded-3xl border border-white/10 bg-white/6" />
            )}
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <h2 className="text-xl font-semibold text-white">Assets by Type</h2>
          <div className="mt-5 h-72">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={assetMix} dataKey="value" innerRadius={62} outerRadius={98} paddingAngle={4}>
                    {assetMix.map((entry, index) => (
                      <Cell key={entry.name} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "#020617", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 18, color: "#fff" }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full rounded-3xl border border-white/10 bg-white/6" />
            )}
          </div>
        </GlassCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_24rem]">
        <GlassCard className="p-5">
          <h2 className="text-xl font-semibold text-white">Episode Performance</h2>
          <div className="mt-5 grid gap-3">
            {platformViews.map((row) => (
              <div key={row.platform} className="grid gap-3 rounded-2xl border border-white/10 bg-white/6 p-4 md:grid-cols-[1fr_auto_auto_auto] md:items-center">
                <div>
                  <p className="font-semibold text-white">{row.platform}</p>
                  <p className="mt-1 text-xs text-slate-500">Manual tracking entry</p>
                </div>
                <span className="text-sm text-slate-300">{row.views} views</span>
                <span className="text-sm text-slate-300">{row.engagement}</span>
                <PlatformStatusBadge status={row.status as "Connected" | "Manual" | "Ready"} />
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <h2 className="text-xl font-semibold text-white">Publishing Status</h2>
          <div className="mt-5 grid gap-3">
            {publishingDistribution.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/6 p-3">
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: colors[index % colors.length] }} />
                  <span className="text-sm text-slate-300">{item.name}</span>
                </div>
                <span className="font-semibold text-white">{item.value}</span>
              </div>
            ))}
          </div>
          <a href="#" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-100">
            Published links <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </GlassCard>
      </section>
    </div>
  );
}
