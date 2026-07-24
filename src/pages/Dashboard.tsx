import { Package, ShoppingCart, Users, IndianRupee, Clock, AlertTriangle, TrendingUp, Eye } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { StatCard } from "@/components/ui/StatCard";
import { OrderStatusBadge } from "@/components/ui/StatusBadge";
import { PageHeader } from "@/components/ui/PageHeader";
import { products, orders, customers, salesData } from "@/lib/data/mock";
import { formatPrice, formatDate } from "@/lib/utils";
import { Link } from "react-router-dom";

const pendingOrders = orders.filter((o) => o.status === "pending").length;
const lowStockVariants = products.flatMap((p) => p.variants).filter((v) => v.stockStatus !== "in_stock").length;
const totalRevenue = orders.filter((o) => o.paymentStatus === "paid").reduce((s, o) => s + o.total, 0);

export function Dashboard() {
  const recentOrders = [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 6);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back! Here's what's happening today."
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        <StatCard
          title="Total Products"
          value={products.length}
          icon={<Package className="w-5 h-5 text-(--gold)" />}
          change="+3 this week"
          changeType="up"
        />
        <StatCard
          title="Total Orders"
          value={orders.length}
          icon={<ShoppingCart className="w-5 h-5 text-blue-400" />}
          iconBg="bg-blue-500/15 border border-blue-500/20"
          change="+12% this month"
          changeType="up"
        />
        <StatCard
          title="Revenue"
          value={formatPrice(totalRevenue)}
          icon={<IndianRupee className="w-5 h-5 text-emerald-400" />}
          iconBg="bg-emerald-500/15 border border-emerald-500/20"
          change="+8.5% vs last month"
          changeType="up"
        />
        <StatCard
          title="Customers"
          value={customers.length}
          icon={<Users className="w-5 h-5 text-purple-400" />}
          iconBg="bg-purple-500/15 border border-purple-500/20"
          change="+2 new today"
          changeType="up"
        />
        <StatCard
          title="Pending Orders"
          value={pendingOrders}
          icon={<Clock className="w-5 h-5 text-amber-400" />}
          iconBg="bg-amber-500/15 border border-amber-500/20"
          change="Needs attention"
          changeType="neutral"
        />
        <StatCard
          title="Low / Out of Stock"
          value={lowStockVariants}
          icon={<AlertTriangle className="w-5 h-5 text-red-400" />}
          iconBg="bg-red-500/15 border border-red-500/20"
          change="Restock required"
          changeType="down"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-(--card) rounded-xl border border-(--border) p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-(--text)">Sales Overview</h3>
              <p className="text-xs text-(--text-muted)">Last 6 months revenue</p>
            </div>
            <TrendingUp className="w-4 h-4 text-(--gold)" />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={salesData} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C9A84C" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#C9A84C" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", color: "var(--text)" }}
                formatter={(value: any) => [formatPrice(Number(value ?? 0)), "Sales"]}
              />
              <Area type="monotone" dataKey="sales" stroke="#C9A84C" strokeWidth={2} fill="url(#salesGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Orders Chart */}
        <div className="bg-(--card) rounded-xl border border-(--border) p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-(--text)">Orders</h3>
              <p className="text-xs text-(--text-muted)">Monthly count</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={salesData} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", color: "var(--text)" }}
              />
              <Bar dataKey="orders" fill="#C9A84C" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-(--card) rounded-xl border border-(--border)">
          <div className="flex items-center justify-between px-5 py-4 border-b border-(--border)">
            <h3 className="text-sm font-semibold text-(--text)">Recent Orders</h3>
            <Link to="/orders" className="text-xs text-(--gold) hover:text-(--gold-light) transition-colors">
              View all →
            </Link>
          </div>
          <div className="divide-y divide-(--border)">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center gap-4 px-5 py-3 hover:bg-(--elevated) transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-medium text-(--text)">{order.orderNumber}</span>
                    <OrderStatusBadge status={order.status} />
                  </div>
                  <p className="text-xs text-(--text-muted) mt-0.5">{order.customerName} · {formatDate(order.createdAt)}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-semibold text-(--text)">{formatPrice(order.total)}</p>
                </div>
                <Link to={`/orders/${order.id}`} className="w-7 h-7 flex items-center justify-center rounded-lg text-(--text-muted) hover:text-(--gold) hover:bg-(--elevated) transition-colors">
                  <Eye className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-(--card) rounded-xl border border-(--border)">
          <div className="flex items-center justify-between px-5 py-4 border-b border-(--border)">
            <h3 className="text-sm font-semibold text-(--text)">Top Products</h3>
            <Link to="/products" className="text-xs text-(--gold) hover:text-(--gold-light) transition-colors">
              View all →
            </Link>
          </div>
          <div className="divide-y divide-(--border)">
            {products.filter((p) => p.isBestSeller).slice(0, 5).map((product, i) => (
              <div key={product.id} className="flex items-center gap-3 px-5 py-3">
                <span className="text-xs font-bold text-(--text-muted) w-4 shrink-0">#{i + 1}</span>
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-9 h-9 rounded-lg object-cover bg-(--elevated) shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-(--text) truncate">{product.name}</p>
                  <p className="text-[10px] text-(--text-muted)">{product.reviewCount} reviews</p>
                </div>
                <span className="text-xs font-semibold text-(--gold) shrink-0">{formatPrice(product.basePrice)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
