import { cn, orderStatusColors, paymentStatusColors, stockStatusColors, stockStatusLabels } from "@/lib/utils";
import type { OrderStatus, PaymentStatus, StockStatus } from "@/lib/data/types";

export function OrderStatusBadge({ status }: { status: OrderStatus | "cancelled" }) {
  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border", orderStatusColors[status])}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold", paymentStatusColors[status])}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export function StockStatusBadge({ status, count }: { status: StockStatus; count: number }) {
  return (
    <span className={cn("text-xs font-semibold", stockStatusColors[status])}>
      {count > 0 ? `${count} — ` : ""}{stockStatusLabels[status]}
    </span>
  );
}
