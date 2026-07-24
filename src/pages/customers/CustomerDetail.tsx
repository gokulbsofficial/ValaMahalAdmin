import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Mail, Phone, ShoppingBag, MapPin, IndianRupee } from "lucide-react";
import { OrderStatusBadge } from "@/components/ui/StatusBadge";
import { customers, orders } from "@/lib/data/mock";
import { formatPrice, formatDate, cn } from "@/lib/utils";

export function CustomerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const customer = customers.find((c) => c.id === id);
  const customerOrders = orders.filter((o) => o.customerId === id);

  if (!customer) return <div className="text-(--text-muted) p-4">Customer not found</div>;

  const initials = customer.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate("/customers")} className="w-8 h-8 flex items-center justify-center rounded-lg text-(--text-muted) hover:text-(--text) hover:bg-(--elevated) transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <h1 className="text-xl font-bold text-(--text)">Customer Profile</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left — Profile & Stats */}
        <div className="space-y-5">
          {/* Profile card */}
          <div className="bg-(--card) rounded-xl border border-(--border) p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-(--gold)/20 border-2 border-(--gold)/40 flex items-center justify-center text-(--gold) text-xl font-bold mx-auto mb-3">
              {initials}
            </div>
            <h2 className="font-semibold text-(--text) text-lg">{customer.name}</h2>
            <span className={cn("inline-block px-2 py-0.5 rounded-full text-xs font-semibold mt-1", customer.status === "active" ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400")}>
              {customer.status}
            </span>
            <div className="mt-4 space-y-2 text-sm text-(--text-secondary)">
              <div className="flex items-center gap-2 justify-center">
                <Mail className="w-3.5 h-3.5 text-(--text-muted)" />
                {customer.email}
              </div>
              <div className="flex items-center gap-2 justify-center">
                <Phone className="w-3.5 h-3.5 text-(--text-muted)" />
                {customer.phone}
              </div>
            </div>
            <p className="text-[10px] text-(--text-muted) mt-3">Member since {formatDate(customer.createdAt)}</p>
          </div>

          {/* Stats */}
          <div className="bg-(--card) rounded-xl border border-(--border) divide-y divide-(--border)">
            {[
              { icon: <ShoppingBag className="w-4 h-4 text-blue-400" />, label: "Total Orders", value: customer.orderCount },
              { icon: <IndianRupee className="w-4 h-4 text-(--gold)" />, label: "Total Spent", value: formatPrice(customer.totalSpent) },
              { icon: <IndianRupee className="w-4 h-4 text-emerald-400" />, label: "Avg. Order Value", value: customer.orderCount > 0 ? formatPrice(Math.round(customer.totalSpent / customer.orderCount)) : "—" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3 px-4 py-3">
                <div className="w-8 h-8 rounded-lg bg-(--elevated) flex items-center justify-center shrink-0">{stat.icon}</div>
                <div>
                  <p className="text-xs text-(--text-muted)">{stat.label}</p>
                  <p className="font-semibold text-(--text)">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Orders */}
        <div className="lg:col-span-2 space-y-5">
          {/* Orders */}
          <div className="bg-(--card) rounded-xl border border-(--border) overflow-hidden">
            <div className="px-5 py-4 border-b border-(--border)">
              <h2 className="text-sm font-semibold text-(--text)">Order History ({customerOrders.length})</h2>
            </div>
            {customerOrders.length === 0 ? (
              <div className="text-center py-10 text-(--text-muted)">No orders yet</div>
            ) : (
              <div className="divide-y divide-(--border)">
                {customerOrders.map((order) => (
                  <div key={order.id} className="flex items-center gap-4 px-5 py-4 hover:bg-(--elevated) transition-colors">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs text-(--gold) font-semibold">{order.orderNumber}</span>
                        <OrderStatusBadge status={order.status} />
                      </div>
                      <p className="text-xs text-(--text-muted) mt-0.5">{order.items.map((i) => i.productName).join(", ")}</p>
                      <p className="text-[10px] text-(--text-muted) mt-0.5">{formatDate(order.createdAt)}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-semibold text-(--text)">{formatPrice(order.total)}</p>
                    </div>
                    <Link to={`/orders/${order.id}`} className="w-7 h-7 flex items-center justify-center rounded-lg text-(--text-muted) hover:text-(--gold) hover:bg-(--elevated) transition-colors shrink-0">
                      →
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Addresses (placeholder since addresses are empty in mock) */}
          <div className="bg-(--card) rounded-xl border border-(--border) p-5">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-(--gold)" />
              <h2 className="text-sm font-semibold text-(--text)">Saved Addresses</h2>
            </div>
            {customer.addresses.length === 0 ? (
              <p className="text-sm text-(--text-muted)">No saved addresses</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {customer.addresses.map((addr) => (
                  <div key={addr.id} className="p-3 rounded-lg border border-(--border) text-sm text-(--text-secondary)">
                    <p className="font-medium text-(--text)">{addr.name}</p>
                    <p>{addr.line1}</p>
                    <p>{addr.city}, {addr.state} — {addr.pincode}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
