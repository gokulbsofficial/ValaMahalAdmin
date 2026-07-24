import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, Search } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { customers as allCustomers } from "@/lib/data/mock";
import { formatPrice, formatDate, cn } from "@/lib/utils";

export function CustomerList() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "blocked">("all");

  const filtered = allCustomers.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search);
    const matchStatus = statusFilter === "all" ? true : c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div>
      <PageHeader title="Customers" subtitle={`${allCustomers.length} registered customers`} />

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-(--text-muted)" />
          <input
            type="text"
            placeholder="Search by name, email, phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 pl-9 pr-3 text-sm bg-(--card) border border-(--border) rounded-lg text-(--text) placeholder:text-(--text-muted) focus:border-(--gold)/60 focus:outline-none"
          />
        </div>
        <div className="flex rounded-lg border border-(--border) overflow-hidden">
          {(["all", "active", "blocked"] as const).map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)} className={cn("px-3 h-9 text-xs font-medium capitalize transition-colors", statusFilter === s ? "bg-(--gold) text-[#0A0A0A]" : "text-(--text-secondary) hover:bg-(--elevated)")}>
              {s}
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
                {["Customer", "Phone", "Orders", "Total Spent", "Member Since", "Status", ""].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-(--text-muted)">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-(--border)">
              {filtered.map((customer) => {
                const initials = customer.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
                return (
                  <tr key={customer.id} className="hover:bg-(--elevated) transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-(--gold)/20 border border-(--gold)/30 flex items-center justify-center text-(--gold) text-xs font-bold shrink-0">
                          {initials}
                        </div>
                        <div>
                          <p className="font-medium text-(--text)">{customer.name}</p>
                          <p className="text-[10px] text-(--text-muted)">{customer.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-(--text-secondary) font-mono text-xs">{customer.phone}</td>
                    <td className="px-4 py-3 text-(--text-secondary)">{customer.orderCount}</td>
                    <td className="px-4 py-3 font-semibold text-(--text)">{formatPrice(customer.totalSpent)}</td>
                    <td className="px-4 py-3 text-xs text-(--text-muted)">{formatDate(customer.createdAt)}</td>
                    <td className="px-4 py-3">
                      <span className={cn("px-2 py-0.5 rounded-full text-xs font-semibold", customer.status === "active" ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400")}>
                        {customer.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Link to={`/customers/${customer.id}`} className="w-7 h-7 flex items-center justify-center rounded-lg text-(--text-muted) hover:text-(--gold) hover:bg-(--elevated) transition-colors">
                        <Eye className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-(--text-muted)">No customers found</div>
        )}
      </div>
    </div>
  );
}
