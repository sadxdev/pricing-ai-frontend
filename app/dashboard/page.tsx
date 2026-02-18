import {
  getRevenueAnalytics,
  getMarginAnalytics,
  getDemandAnalytics,
  getAlertsSummary,
} from "@/lib/api-client";

import { KpiCard } from "@/components/kpi-card";
import { RevenueChart } from "@/components/charts/revenue-chart";
import { DemandChart } from "@/components/charts/demand-chart";
import { AlertsSummaryCard } from "@/components/alerts-summary";

export default async function DashboardPage() {
  const revenueData = await getRevenueAnalytics();
  const marginData = await getMarginAnalytics();
  const demandData = await getDemandAnalytics();
  const alertsData = await getAlertsSummary();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Dashboard Overview</h2>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        <KpiCard title="Total Revenue" value={`₹ ${revenueData.total}`} />
        <KpiCard
          title="Avg Margin"
          value={`${marginData.avg_margin}%`}
        />
        <KpiCard
          title="Total Demand"
          value={demandData.total}
        />
        <KpiCard
          title="Active Alerts"
          value={alertsData.total}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-4">
        <RevenueChart data={revenueData.timeseries} />
        <DemandChart data={demandData.timeseries} />
      </div>

      {/* Alerts Summary */}
      <AlertsSummaryCard data={alertsData} />
    </div>
  );
}
