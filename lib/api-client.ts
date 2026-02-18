import {
  RevenueAnalyticsResponse,
  MarginAnalyticsResponse,
  DemandAnalyticsResponse,
  AlertsSummary,
} from "@/types";
import { SkuRow } from "@/types";


const BASE_URL = "http://127.0.0.1:8000";

async function fetchJSON<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${BASE_URL}${url}`, {
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
    ...options,
  });

  if (!res.ok) {
    throw new Error(`API Error: ${res.status}`);
  }

  return res.json() as Promise<T>;
}


// ✅ Strongly typed APIs
export async function getRevenueAnalytics(): Promise<RevenueAnalyticsResponse> {
  return fetchJSON("/analytics/revenue");
}

export async function getMarginAnalytics(): Promise<MarginAnalyticsResponse> {
  return fetchJSON("/analytics/margin");
}

export async function getDemandAnalytics(): Promise<DemandAnalyticsResponse> {
  return fetchJSON("/analytics/demand");
}

export async function getAlertsSummary(): Promise<AlertsSummary> {
  return fetchJSON("/alerts/summary");
}


// Fetch all SKUs
export async function getSkus(): Promise<SkuRow[]> {
  return fetchJSON("/skus");
}

// Apply new price
export async function applyPrice(
  skuId: string,
  price: number
): Promise<{ success: boolean }> {
  return fetchJSON(`/pricing/apply`, {
    method: "POST",
    body: JSON.stringify({
      sku_id: skuId,
      price,
    }),
  });
}
