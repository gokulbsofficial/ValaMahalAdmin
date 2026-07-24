import { TrendingUp, ShoppingCart, Package, Users, IndianRupee } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell,
} from "recharts";
import { PageHeader } from "@/components/ui/PageHeader";
import { products, orders, customers, salesData } from "@/lib/data/mock";
import { formatPrice, cn } from "@/lib/utils";

const categoryRevenue = Object.entries(
  orders.flatMap((o) => o.items).reduce<Record<string, number>>((acc, item) => {
    const p = products.find((pr) => pr.id === item.productId);
    const cat = p?.categoryName ?? "Unknown";
    acc[cat] = (acc[cat] ?? 0) + item.total;
    return acc;
  }, {})
).map(([name, value]) => ({ name, value }));

const GOLD_SHADES = ["#C9A84C", "#D4B96A", "#B8923A", "#E8C876", "#A07828", "#F0D898"];

const topProducts = [...products]
  .sort((a, b) => b.reviewCount - a.reviewCount)
  .slice(0, 5);

const monthlyCustomers = salesData.map((d, i) => ({ month: d.month, customers: 15 + i * 3 }));

const kpis = [
  { label: "Total Revenue", value: formatPrice(orders.filter((o) => o.paymentStatus === "paid").reduce((s, o) => s + o.total, 0)), change: "+12.5%", up: true, icon: <IndianRupee className="w-4 h-4 text-(--gold)" /> },
  { label: "Total Orders", value: orders.length, change: "+8.2%", up: true, icon: <ShoppingCart className="w-4 h-4 text-blue-400" /> },
  { label: "Active Customers", value: customers.filter((c) => c.status === "active").length, change: "+3 this month", up: true, icon: <Users className="w-4 h-4 text-purple-400" /> },
  { label: "Products", value: products.filter((p) => p.status === "published").length, change: `${products.length} total`, up: true, icon: <Package className="w-4 h-4 text-emerald-400" /> },
];

export function Reports() {
  return (
    <div>
      <PageHeader title="Reports & Analytics" subtitle="Business performance overview" />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpis.map((k) => (
          <div key={k.label} className="bg-(--card) rounded-xl border border-(--border) p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-(--text-muted)">{k.label}</p>
              <div className="w-8 h-8 rounded-lg bg-(--elevated) flex items-center justify-center">{k.icon}</div>
            </div>
            <p className="text-2xl font-bold text-(--text)">{k.value}</p>
            <p className={cn("text-xs mt-1 font-medium", k.up ? "text-emerald-400" : "text-red-400")}>{k.change}</p>
          </div>
        ))}
      </div>

      {/* Sales trend + Category pie */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        {/* Sales area */}
        <div className="lg:col-span-2 bg-(--card) rounded-xl border border-(--border) p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-(--text)">Revenue Trend</h3>
              <p className="text-xs text-(--text-muted)">6-month comparison</p>
            </div>
            <TrendingUp className="w-4 h-4 text-(--gold)" />
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C9A84C" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#C9A84C" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", color: "var(--text)" }} formatter={(value: any) => [formatPrice(Number(value ?? 0)), "Revenue"]} />
              <Area type="monotone" dataKey="sales" stroke="#C9A84C" strokeWidth={2} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category pie */}
        <div className="bg-(--card) rounded-xl border border-(--border) p-5">
          <h3 className="text-sm font-semibold text-(--text) mb-1">Revenue by Category</h3>
          <p className="text-xs text-(--text-muted) mb-4">Based on orders</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={categoryRevenue} dataKey="value" innerRadius={45} outerRadius={70} paddingAngle={3}>
                {categoryRevenue.map((_, i) => <Cell key={i} fill={GOLD_SHADES[i % GOLD_SHADES.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", color: "var(--text)" }} formatter={(value: any) => formatPrice(Number(value ?? 0))} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-1">
            {categoryRevenue.map((c, i) => (
              <div key={c.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: GOLD_SHADES[i % GOLD_SHADES.length] }} />
                  <span className="text-(--text-secondary)">{c.name}</span>
                </div>
                <span className="text-(--text) font-medium">{formatPrice(c.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Orders bar + Customer growth */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <div className="bg-(--card) rounded-xl border border-(--border) p-5">
          <h3 className="text-sm font-semibold text-(--text) mb-1">Monthly Orders</h3>
          <p className="text-xs text-(--text-muted) mb-4">Order volume per month</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", color: "var(--text)" }} />
              <Bar dataKey="orders" fill="#C9A84C" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-(--card) rounded-xl border border-(--border) p-5">
          <h3 className="text-sm font-semibold text-(--text) mb-1">Customer Growth</h3>
          <p className="text-xs text-(--text-muted) mb-4">New customers over time</p>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={monthlyCustomers}>
              <defs>
                <linearGradient id="custGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9C27B0" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#9C27B0" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", color: "var(--text)" }} />
              <Area type="monotone" dataKey="customers" stroke="#9C27B0" strokeWidth={2} fill="url(#custGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top selling products */}
      <div className="bg-(--card) rounded-xl border border-(--border) overflow-hidden">
        <div className="px-5 py-4 border-b border-(--border)">
          <h3 className="text-sm font-semibold text-(--text)">Top Selling Products</h3>
        </div>
        <div className="divide-y divide-(--border)">
          {topProducts.map((p, i) => (
            <div key={p.id} className="flex items-center gap-4 px-5 py-3 hover:bg-(--elevated) transition-colors">
              <span className="text-sm font-bold text-(--text-muted) w-5 shrink-0">#{i + 1}</span>
              <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-lg object-cover bg-(--elevated) shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-(--text) truncate text-sm">{p.name}</p>
                <p className="text-xs text-(--text-muted)">{p.categoryName} · {p.reviewCount} reviews · â­ {p.rating}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-semibold text-(--gold)">{formatPrice(p.basePrice)}</p>
                <p className="text-[10px] text-(--text-muted)">{p.variants.reduce((s, v) => s + v.stock, 0)} in stock</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
