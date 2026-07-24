import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, User, CreditCard, Package, CheckCircle, Clock, Truck, XCircle } from "lucide-react";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/ui/StatusBadge";
import { orders } from "@/lib/data/mock";
import { formatPrice, formatDateTime, cn } from "@/lib/utils";
import type { OrderStatus } from "@/lib/data/types";

const STATUS_FLOW: OrderStatus[] = ["pending", "confirmed", "packed", "shipped", "delivered"];

const STATUS_ICONS: Record<string, React.ReactNode> = {
  pending: <Clock className="w-4 h-4" />,
  confirmed: <CheckCircle className="w-4 h-4" />,
  packed: <Package className="w-4 h-4" />,
  shipped: <Truck className="w-4 h-4" />,
  delivered: <CheckCircle className="w-4 h-4" />,
  cancelled: <XCircle className="w-4 h-4" />,
};

export function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const order = orders.find((o) => o.id === id);
  const [currentStatus, setCurrentStatus] = useState<string>(order?.status ?? "pending");

  if (!order) return <div className="text-(--text-muted) p-4">Order not found</div>;

  const completedStep = STATUS_FLOW.indexOf(currentStatus as OrderStatus);

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate("/orders")} className="w-8 h-8 flex items-center justify-center rounded-lg text-(--text-muted) hover:text-(--text) hover:bg-(--elevated) transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-(--text)">{order.orderNumber}</h1>
          <p className="text-xs text-(--text-muted)">Placed on {formatDateTime(order.createdAt)}</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <OrderStatusBadge status={currentStatus as OrderStatus | "cancelled"} />
          <PaymentStatusBadge status={order.paymentStatus} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left — Main */}
        <div className="lg:col-span-2 space-y-5">
          {/* Order Timeline / Status Stepper */}
          {currentStatus !== "cancelled" && (
            <div className="bg-(--card) rounded-xl border border-(--border) p-5">
              <h2 className="text-sm font-semibold text-(--text) mb-5">Order Progress</h2>
              <div className="flex items-center justify-between relative">
                <div className="absolute inset-x-0 top-4 h-0.5 bg-(--border)" />
                <div
                  className="absolute top-4 left-0 h-0.5 bg-(--gold) transition-all duration-500"
                  style={{ width: completedStep >= 0 ? `${(completedStep / (STATUS_FLOW.length - 1)) * 100}%` : "0%" }}
                />
                {STATUS_FLOW.map((status, i) => {
                  const done = i <= completedStep;
                  return (
                    <div key={status} className="relative z-10 flex flex-col items-center gap-1.5">
                      <div className={cn("w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors text-xs", done ? "bg-(--gold) border-(--gold) text-[#0A0A0A]" : "bg-(--card) border-(--border) text-(--text-muted)")}>
                        {STATUS_ICONS[status]}
                      </div>
                      <span className={cn("text-[10px] font-medium capitalize", done ? "text-(--gold)" : "text-(--text-muted)")}>{status}</span>
                    </div>
                  );
                })}
              </div>
              <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-(--border)">
                <span className="text-xs text-(--text-secondary)">Update status:</span>
                {STATUS_FLOW.map((s) => (
                  <button key={s} onClick={() => setCurrentStatus(s)} className={cn("h-7 px-3 text-xs font-medium rounded-full capitalize transition-colors border", currentStatus === s ? "bg-(--gold) text-[#0A0A0A] border-(--gold)" : "border-(--border) text-(--text-muted) hover:border-(--gold)/40")}>
                    {s}
                  </button>
                ))}
                <button onClick={() => setCurrentStatus("cancelled")} className={cn("h-7 px-3 text-xs font-medium rounded-full capitalize transition-colors border", currentStatus === "cancelled" ? "bg-red-500/20 text-red-400 border-red-500/40" : "border-(--border) text-(--text-muted) hover:border-red-500/30 hover:text-red-400")}>
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Order Items */}
          <div className="bg-(--card) rounded-xl border border-(--border) overflow-hidden">
            <div className="px-5 py-4 border-b border-(--border)">
              <h2 className="text-sm font-semibold text-(--text)">Order Items</h2>
            </div>
            <div className="divide-y divide-(--border)">
              {order.items.map((item) => (
                <div key={item.variantId} className="flex items-center gap-4 px-5 py-4">
                  <img src={item.image} alt={item.productName} className="w-14 h-14 rounded-lg object-cover bg-(--elevated) shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-(--text) truncate">{item.productName}</p>
                    <p className="text-xs text-(--text-muted) mt-0.5">{item.variantLabel}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold text-(--text)">{formatPrice(item.total)}</p>
                    <p className="text-xs text-(--text-muted)">{formatPrice(item.price)} Ã— {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-5 py-4 border-t border-(--border) bg-(--elevated) space-y-2">
              <div className="flex justify-between text-sm text-(--text-secondary)">
                <span>Subtotal</span><span>{formatPrice(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-sm text-emerald-400">
                  <span>Discount</span><span>-{formatPrice(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm text-(--text-secondary)">
                <span>Shipping</span><span>{order.shippingCharge === 0 ? "Free" : formatPrice(order.shippingCharge)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-(--text) pt-2 border-t border-(--border)">
                <span>Total</span><span className="text-(--gold)">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-(--card) rounded-xl border border-(--border) p-5">
            <h2 className="text-sm font-semibold text-(--text) mb-4">Activity Timeline</h2>
            <div className="relative pl-6 space-y-4">
              <div className="absolute left-1.5 top-1 bottom-1 w-0.5 bg-(--border)" />
              {order.timeline.map((t, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-6 top-0.5 w-3 h-3 rounded-full bg-(--gold) border-2 border-(--card)" />
                  <p className="text-sm font-medium text-(--text) capitalize">{t.status}</p>
                  <p className="text-xs text-(--text-muted)">{formatDateTime(t.date)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          {/* Customer */}
          <div className="bg-(--card) rounded-xl border border-(--border) p-5">
            <div className="flex items-center gap-2 mb-3">
              <User className="w-4 h-4 text-(--gold)" />
              <h2 className="text-sm font-semibold text-(--text)">Customer</h2>
            </div>
            <p className="font-medium text-(--text)">{order.customerName}</p>
            <p className="text-xs text-(--text-muted) mt-0.5">{order.customerEmail}</p>
          </div>

          {/* Shipping Address */}
          <div className="bg-(--card) rounded-xl border border-(--border) p-5">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-(--gold)" />
              <h2 className="text-sm font-semibold text-(--text)">Shipping Address</h2>
            </div>
            <div className="text-sm text-(--text-secondary) space-y-0.5">
              <p className="font-medium text-(--text)">{order.shippingAddress.name}</p>
              <p>{order.shippingAddress.line1}</p>
              {order.shippingAddress.line2 && <p>{order.shippingAddress.line2}</p>}
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} — {order.shippingAddress.pincode}</p>
              <p className="text-(--text-muted)">📞 {order.shippingAddress.phone}</p>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-(--card) rounded-xl border border-(--border) p-5">
            <div className="flex items-center gap-2 mb-3">
              <CreditCard className="w-4 h-4 text-(--gold)" />
              <h2 className="text-sm font-semibold text-(--text)">Payment</h2>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-(--text-muted)">Method</span>
                <span className="text-(--text)">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-(--text-muted)">Status</span>
                <PaymentStatusBadge status={order.paymentStatus} />
              </div>
              <div className="flex justify-between font-semibold pt-1 border-t border-(--border)">
                <span className="text-(--text)">Amount Paid</span>
                <span className="text-(--gold)">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
