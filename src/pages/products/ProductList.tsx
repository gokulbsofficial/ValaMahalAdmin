import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, Edit, Trash2, GitBranch } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { products as allProducts } from "@/lib/data/mock";
import { formatPrice, formatDate, truncate, cn } from "@/lib/utils";

export function ProductList() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");

  const filtered = allProducts.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.categoryName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" ? true : p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div>
      <PageHeader
        title="Products"
        subtitle={`${allProducts.length} products total`}
        action={
          <Link
            to="/products/new"
            className="flex items-center gap-2 h-9 px-4 text-sm font-semibold bg-(--gold) text-[#0A0A0A] rounded-lg hover:bg-(--gold-light) transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </Link>
        }
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-(--text-muted)" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 pl-9 pr-3 text-sm bg-(--card) border border-(--border) rounded-lg text-(--text) placeholder:text-(--text-muted) focus:border-(--gold)/60 focus:outline-none"
          />
        </div>
        <div className="flex rounded-lg border border-(--border) overflow-hidden">
          {(["all", "published", "draft"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={cn(
                "px-3 h-9 text-xs font-medium capitalize transition-colors",
                statusFilter === s ? "bg-(--gold) text-[#0A0A0A]" : "text-(--text-secondary) hover:bg-(--elevated)"
              )}
            >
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
                {["Product", "Category", "Price", "Variants", "Status", "Created", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-(--text-muted)">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-(--border)">
              {filtered.map((product) => (
                <tr key={product.id} className="hover:bg-(--elevated) transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-10 h-10 rounded-lg object-cover bg-(--surface) shrink-0"
                      />
                      <div>
                        <p className="font-medium text-(--text) leading-tight">{truncate(product.name, 32)}</p>
                        <p className="text-[10px] text-(--text-muted)">â­ {product.rating} ({product.reviewCount})</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-(--text-secondary)">{product.categoryName}</td>
                  <td className="px-4 py-3 font-semibold text-(--text)">
                    {formatPrice(product.basePrice)}
                    {product.comparePrice && (
                      <span className="text-[10px] line-through text-(--text-muted) ml-1">
                        {formatPrice(product.comparePrice)}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-(--text-secondary)">{product.variants.length}</td>
                  <td className="px-4 py-3">
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-xs font-semibold",
                      product.status === "published"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-(--elevated) text-(--text-muted)"
                    )}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-(--text-muted) text-xs">{formatDate(product.createdAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Link
                        to={`/products/${product.id}/variants`}
                        title="Manage variants"
                        className="w-7 h-7 flex items-center justify-center rounded-lg text-(--text-muted) hover:text-(--gold) hover:bg-(--elevated) transition-colors"
                      >
                        <GitBranch className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        to={`/products/${product.id}/edit`}
                        className="w-7 h-7 flex items-center justify-center rounded-lg text-(--text-muted) hover:text-(--gold) hover:bg-(--elevated) transition-colors"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </Link>
                      <button className="w-7 h-7 flex items-center justify-center rounded-lg text-(--text-muted) hover:text-red-400 hover:bg-red-500/10 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-(--text-muted)">No products found</div>
        )}
      </div>
    </div>
  );
}
