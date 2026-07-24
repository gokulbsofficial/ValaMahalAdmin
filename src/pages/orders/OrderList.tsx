import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, Search } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/ui/StatusBadge";
import { orders as allOrders } from "@/lib/data/mock";
import { formatPrice, formatDate, cn } from "@/lib/utils";
import type { OrderStatus } from "@/lib/data/types";

const STATUS_FILTERS: { label: string; value: "all" | OrderStatus }[] = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Packed", value: "packed" },
  { label: "Shipped", value: "shipped" },
  { label: "Delivered", value: "delivered" },
  { label: "Cancelled", value: "cancelled" },
];

export function OrderList() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | OrderStatus>("all");

  const filtered = allOrders.filter((o) => {
    const matchSearch =
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" ? true : o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const sorted = [...filtered].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div>
      <PageHeader title="Orders" subtitle={`${allOrders.length} total orders`} />

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-(--text-muted)" />
          <input
            type="text"
            placeholder="Search orders or customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 pl-9 pr-3 text-sm bg-(--card) border border-(--border) rounded-lg text-(--text) placeholder:text-(--text-muted) focus:border-(--gold)/60 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1">
          {STATUS_FILTERS.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setStatusFilter(value)}
              className={cn(
                "h-9 px-3 text-xs font-medium rounded-lg capitalize transition-colors border",
                statusFilter === value
                  ? "bg-(--gold) text-[#0A0A0A] border-(--gold)"
                  : "border-(--border) text-(--text-secondary) hover:border-(--gold)/40"
              )}
            >
              {label}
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
                {["Order #", "Customer", "Items", "Amount", "Payment", "Status", "Date", ""].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-(--text-muted)">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-(--border)">
              {sorted.map((order) => (
                <tr key={order.id} className="hover:bg-(--elevated) transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-(--gold) font-semibold">{order.orderNumber}</td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-(--text) font-medium">{order.customerName}</p>
                      <p className="text-[10px] text-(--text-muted)">{order.customerEmail}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-(--text-secondary)">{order.items.reduce((s, i) => s + i.quantity, 0)} items</td>
                  <td className="px-4 py-3 font-semibold text-(--text)">
                    {formatPrice(order.total)}
                    {order.discount > 0 && <span className="text-[10px] text-emerald-400 ml-1">-{formatPrice(order.discount)}</span>}
                  </td>
                  <td className="px-4 py-3"><PaymentStatusBadge status={order.paymentStatus} /></td>
                  <td className="px-4 py-3"><OrderStatusBadge status={order.status} /></td>
                  <td className="px-4 py-3 text-xs text-(--text-muted)">{formatDate(order.createdAt)}</td>
                  <td className="px-4 py-3">
                    <Link to={`/orders/${order.id}`} className="w-7 h-7 flex items-center justify-center rounded-lg text-(--text-muted) hover:text-(--gold) hover:bg-(--elevated) transition-colors">
                      <Eye className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {sorted.length === 0 && (
          <div className="text-center py-12 text-(--text-muted)">No orders found</div>
        )}
      </div>
    </div>
  );
}
