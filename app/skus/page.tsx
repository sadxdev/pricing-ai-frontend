import { getSkus } from "@/lib/api-client";
import { SkuTable } from "@/components/sku-table";

export default async function SkusPage() {
  const skus = await getSkus();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">SKU Pricing</h2>

      <SkuTable data={skus} />
    </div>
  );
}
