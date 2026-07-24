import { useState } from "react";
import { Search, Plus, Minus, AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StockStatusBadge } from "@/components/ui/StatusBadge";
import { products as allProducts } from "@/lib/data/mock";
import { formatPrice, cn } from "@/lib/utils";
import type { ProductVariant, StockStatus } from "@/lib/data/types";

type FlatVariant = ProductVariant & { productName: string; productId: string };

function buildInventory(): FlatVariant[] {
  return allProducts.flatMap((p) =>
    p.variants.map((v) => ({ ...v, productName: p.name, productId: p.id }))
  );
}

export function Inventory() {
  const [inventory, setInventory] = useState<FlatVariant[]>(buildInventory());
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | StockStatus>("all");
  const [adjustId, setAdjustId] = useState<string | null>(null);
  const [adjustAmount, setAdjustAmount] = useState(0);

  const filtered = inventory.filter((v) => {
    const matchSearch =
      v.productName.toLowerCase().includes(search.toLowerCase()) ||
      v.sku.toLowerCase().includes(search.toLowerCase()) ||
      v.color.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" ? true : v.stockStatus === filter;
    return matchSearch && matchFilter;
  });

  function adjustStock(id: string, delta: number) {
    setInventory((inv) =>
      inv.map((v) => {
        if (v.id !== id) return v;
        const newStock = Math.max(0, v.stock + delta);
        const stockStatus: StockStatus = newStock === 0 ? "out_of_stock" : newStock <= 5 ? "low_stock" : "in_stock";
        return { ...v, stock: newStock, stockStatus };
      })
    );
  }

  function applyAdjust(id: string) {
    setInventory((inv) =>
      inv.map((v) => {
        if (v.id !== id) return v;
        const newStock = Math.max(0, adjustAmount);
        const stockStatus: StockStatus = newStock === 0 ? "out_of_stock" : newStock <= 5 ? "low_stock" : "in_stock";
        return { ...v, stock: newStock, stockStatus };
      })
    );
    setAdjustId(null);
    setAdjustAmount(0);
  }

  const lowCount = inventory.filter((v) => v.stockStatus === "low_stock").length;
  const outCount = inventory.filter((v) => v.stockStatus === "out_of_stock").length;
  const totalValue = inventory.reduce((s, v) => s + v.price * v.stock, 0);

  return (
    <div>
      <PageHeader title="Inventory" subtitle={`${inventory.length} SKUs across ${allProducts.length} products`} />

      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-4 mb-5">
        {[
          { label: "Low Stock", value: lowCount, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
          { label: "Out of Stock", value: outCount, color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
          { label: "Inventory Value", value: formatPrice(totalValue), color: "text-(--gold)", bg: "bg-(--gold)/10 border-(--gold)/20" },
        ].map((s) => (
          <div key={s.label} className={cn("rounded-xl border p-4", s.bg)}>
            <p className="text-xs text-(--text-muted)">{s.label}</p>
            <p className={cn("text-xl font-bold mt-1", s.color)}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-(--text-muted)" />
          <input type="text" placeholder="Search SKU, product, color..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full h-9 pl-9 pr-3 text-sm bg-(--card) border border-(--border) rounded-lg text-(--text) placeholder:text-(--text-muted) focus:border-(--gold)/60 focus:outline-none" />
        </div>
        <div className="flex rounded-lg border border-(--border) overflow-hidden">
          {(["all", "in_stock", "low_stock", "out_of_stock"] as const).map((s) => (
            <button key={s} onClick={() => setFilter(s)} className={cn("h-9 px-3 text-xs font-medium capitalize transition-colors whitespace-nowrap", filter === s ? "bg-(--gold) text-[#0A0A0A]" : "text-(--text-secondary) hover:bg-(--elevated)")}>
              {s.replace(/_/g, " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-(--card) rounded-xl border border-(--border) overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-(--border)">
                {["Product", "Variant", "SKU", "Price", "Stock", "Status", "Adjust"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-(--text-muted)">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-(--border)">
              {filtered.map((v) => (
                <tr key={v.id} className={cn("hover:bg-(--elevated) transition-colors", v.stockStatus === "out_of_stock" && "bg-red-500/5")}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      {v.stockStatus !== "in_stock" && <AlertTriangle className={cn("w-3 h-3 shrink-0", v.stockStatus === "out_of_stock" ? "text-red-400" : "text-amber-400")} />}
                      <span className="text-(--text) font-medium text-xs leading-tight max-w-[160px] truncate">{v.productName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full shrink-0 border border-(--border)" style={{ backgroundColor: v.colorHex }} />
                      <span className="text-(--text-secondary) text-xs">{v.color} / {v.size} / {v.material}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-[10px] text-(--text-muted)">{v.sku}</td>
                  <td className="px-4 py-3 text-(--text) font-semibold">{formatPrice(v.price)}</td>
                  <td className="px-4 py-3">
                    {adjustId === v.id ? (
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          value={adjustAmount}
                          onChange={(e) => setAdjustAmount(+e.target.value)}
                          className="w-16 h-7 px-2 text-xs bg-(--elevated) border border-(--gold)/60 rounded text-(--text) focus:outline-none"
                          autoFocus
                        />
                        <button onClick={() => applyAdjust(v.id)} className="h-7 px-2 text-[10px] bg-(--gold) text-[#0A0A0A] rounded font-semibold hover:bg-(--gold-light)">Set</button>
                        <button onClick={() => setAdjustId(null)} className="h-7 px-2 text-[10px] border border-(--border) text-(--text-muted) rounded">✕</button>
                      </div>
                    ) : (
                      <span className={cn("font-bold text-sm", v.stockStatus === "out_of_stock" ? "text-red-400" : v.stockStatus === "low_stock" ? "text-amber-400" : "text-(--text)")}>{v.stock}</span>
                    )}
                  </td>
                  <td className="px-4 py-3"><StockStatusBadge status={v.stockStatus} count={v.stock} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => adjustStock(v.id, -1)} className="w-6 h-6 flex items-center justify-center rounded border border-(--border) text-(--text-muted) hover:border-red-500/40 hover:text-red-400 transition-colors">
                        <Minus className="w-3 h-3" />
                      </button>
                      <button onClick={() => adjustStock(v.id, 1)} className="w-6 h-6 flex items-center justify-center rounded border border-(--border) text-(--text-muted) hover:border-emerald-500/40 hover:text-emerald-400 transition-colors">
                        <Plus className="w-3 h-3" />
                      </button>
                      <button onClick={() => { setAdjustId(v.id); setAdjustAmount(v.stock); }} className="h-6 px-2 text-[10px] border border-(--border) text-(--text-muted) rounded hover:border-(--gold)/40 hover:text-(--gold) transition-colors">Set</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-(--text-muted)">No inventory items found</div>
        )}
      </div>
    </div>
  );
}
