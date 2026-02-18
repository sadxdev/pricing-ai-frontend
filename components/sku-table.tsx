"use client";

import { SkuRow } from "@/types";
import { applyPrice } from "@/lib/api-client";
import { useState } from "react";

interface Props {
  data: SkuRow[];
}

export function SkuTable({ data }: Props) {
  const [loadingSku, setLoadingSku] = useState<string | null>(null);

  const handleApply = async (sku: SkuRow) => {
    try {
      setLoadingSku(sku.sku_id);

      await applyPrice(sku.sku_id, sku.recommended_price);

      alert(`Price applied for ${sku.name}`);
    } catch (err) {
      console.error(err);
      alert("Failed to apply price");
    } finally {
      setLoadingSku(null);
    }
  };

  const getStatusColor = (status: SkuRow["status"]) => {
    switch (status) {
      case "low_margin":
        return "text-red-600";
      case "overpriced":
        return "text-yellow-600";
      case "undercut":
        return "text-blue-600";
      default:
        return "text-green-600";
    }
  };

  return (
    <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="text-left p-4">SKU</th>
            <th className="text-left p-4">Current Price</th>
            <th className="text-left p-4">Recommended</th>
            <th className="text-left p-4">Competitor</th>
            <th className="text-left p-4">Demand</th>
            <th className="text-left p-4">Status</th>
            <th className="text-right p-4">Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map((sku) => (
            <tr key={sku.sku_id} className="border-t">
              <td className="p-4 font-medium">{sku.name}</td>
              <td className="p-4">₹ {sku.current_price}</td>
              <td className="p-4 font-semibold text-blue-600">
                ₹ {sku.recommended_price}
              </td>
              <td className="p-4">₹ {sku.competitor_price}</td>
              <td className="p-4">{sku.demand}</td>
              <td className={`p-4 font-medium ${getStatusColor(sku.status)}`}>
                {sku.status}
              </td>

              <td className="p-4 text-right">
                <button
                  onClick={() => handleApply(sku)}
                  disabled={loadingSku === sku.sku_id}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50"
                >
                  {loadingSku === sku.sku_id ? "Applying..." : "Apply"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
