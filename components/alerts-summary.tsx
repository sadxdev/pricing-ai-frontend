import { AlertsSummary } from "@/types";

interface Props {
  data: AlertsSummary;
}

export function AlertsSummaryCard({ data }: Props) {
  return (
    <div className="bg-white rounded-2xl border p-5">
      <h3 className="text-lg font-semibold mb-3">Alerts Summary</h3>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>Total Alerts: {data.total}</div>
        <div className="text-red-600">High: {data.high}</div>
        <div className="text-yellow-600">Medium: {data.medium}</div>
        <div className="text-green-600">Low: {data.low}</div>
      </div>
    </div>
  );
}
