export interface RevenuePoint {
  date: string;
  revenue: number;
}

export interface RevenueAnalyticsResponse {
  total: number;
  timeseries: RevenuePoint[];
}

export interface MarginAnalyticsResponse {
  avg_margin: number;
}

export interface DemandPoint {
  date: string;
  demand: number;
}

export interface DemandAnalyticsResponse {
  total: number;
  timeseries: DemandPoint[];
}

export interface AlertsSummary {
  total: number;
  high: number;
  medium: number;
  low: number;
}

export interface SkuRow {
  sku_id: string;
  name: string;
  current_price: number;
  recommended_price: number;
  competitor_price: number;
  demand: number;
  status: "active" | "low_margin" | "overpriced" | "undercut";
}
