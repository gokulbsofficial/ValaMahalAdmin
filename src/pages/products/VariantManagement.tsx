import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Edit, Trash2, Save } from "lucide-react";
import { StockStatusBadge } from "@/components/ui/StatusBadge";
import { products } from "@/lib/data/mock";
import { formatPrice } from "@/lib/utils";
import type { ProductVariant } from "@/lib/data/types";

const COLORS = [
  { n: "Red", h: "#E53935" }, { n: "Blue", h: "#1E88E5" }, { n: "Green", h: "#43A047" },
  { n: "Gold", h: "#C9A84C" }, { n: "Pink", h: "#E91E63" }, { n: "Purple", h: "#9C27B0" },
  { n: "Black", h: "#212121" }, { n: "White", h: "#F5F5F5" },
];
const SIZES: ("2.2" | "2.4" | "2.6" | "2.8")[] = ["2.2", "2.4", "2.6", "2.8"];
const MATERIALS: ProductVariant["material"][] = ["Glass", "Metal", "Lac", "Plastic", "Stone"];

export function VariantManagement() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  const [variants, setVariants] = useState<ProductVariant[]>(product?.variants ?? []);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    color: "Red", colorHex: "#E53935", size: "2.4" as ProductVariant["size"],
    material: "Glass" as ProductVariant["material"], price: product?.basePrice ?? 499,
    comparePrice: undefined as number | undefined, stock: 10,
  });

  if (!product) return <div className="text-(--text-muted)">Product not found</div>;

  function handleAddVariant(e: React.FormEvent) {
    e.preventDefault();
    const colorInfo = COLORS.find((c) => c.n === form.color)!;
    if (editingId) {
      setVariants((v) => v.map((vr) => vr.id === editingId ? {
        ...vr, ...form, colorHex: colorInfo.h,
        sku: `VM-${product!.id.toUpperCase()}-${form.color.slice(0, 2).toUpperCase()}-${form.size}`,
        stockStatus: form.stock === 0 ? "out_of_stock" : form.stock <= 5 ? "low_stock" : "in_stock",
      } : vr));
      setEditingId(null);
    } else {
      const newVariant: ProductVariant = {
        id: `${product!.id}-v${Date.now()}`,
        productId: product!.id,
        ...form,
        colorHex: colorInfo.h,
        sku: `VM-${product!.id.toUpperCase()}-${form.color.slice(0, 2).toUpperCase()}-${form.size}-${Date.now()}`,
        stockStatus: form.stock === 0 ? "out_of_stock" : form.stock <= 5 ? "low_stock" : "in_stock",
      };
      setVariants((v) => [...v, newVariant]);
    }
    setShowForm(false);
  }

  function startEdit(v: ProductVariant) {
    setEditingId(v.id);
    setForm({ color: v.color, colorHex: v.colorHex, size: v.size, material: v.material, price: v.price, comparePrice: v.comparePrice, stock: v.stock });
    setShowForm(true);
  }

  function deleteVariant(id: string) {
    setVariants((v) => v.filter((vr) => vr.id !== id));
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate("/products")} className="w-8 h-8 flex items-center justify-center rounded-lg text-(--text-muted) hover:text-(--text) hover:bg-(--elevated) transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-(--text)">Variant Management</h1>
          <p className="text-xs text-(--text-muted)">{product.name}</p>
        </div>
        <button
          onClick={() => { setEditingId(null); setForm({ color: "Red", colorHex: "#E53935", size: "2.4", material: "Glass", price: product.basePrice, comparePrice: undefined, stock: 10 }); setShowForm(true); }}
          className="ml-auto flex items-center gap-2 h-9 px-4 text-sm font-semibold bg-(--gold) text-[#0A0A0A] rounded-lg hover:bg-(--gold-light) transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Variant
        </button>
      </div>

      {/* Variant form */}
      {showForm && (
        <div className="bg-(--card) rounded-xl border border-(--gold)/30 p-5 mb-5">
          <h3 className="text-sm font-semibold text-(--text) mb-4">
            {editingId ? "Edit Variant" : "Add New Variant"}
          </h3>
          <form onSubmit={handleAddVariant} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {/* Color */}
            <div>
              <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Color</label>
              <select value={form.color} onChange={(e) => setForm((f) => ({ ...f, color: e.target.value, colorHex: COLORS.find((c) => c.n === e.target.value)?.h ?? f.colorHex }))} className="w-full h-9 px-2 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none appearance-none cursor-pointer">
                {COLORS.map((c) => <option key={c.n} value={c.n}>{c.n}</option>)}
              </select>
            </div>
            {/* Size */}
            <div>
              <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Size</label>
              <select value={form.size} onChange={(e) => setForm((f) => ({ ...f, size: e.target.value as ProductVariant["size"] }))} className="w-full h-9 px-2 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none appearance-none cursor-pointer">
                {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            {/* Material */}
            <div>
              <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Material</label>
              <select value={form.material} onChange={(e) => setForm((f) => ({ ...f, material: e.target.value as ProductVariant["material"] }))} className="w-full h-9 px-2 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none appearance-none cursor-pointer">
                {MATERIALS.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            {/* Price */}
            <div>
              <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Price (₹)</label>
              <input type="number" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: +e.target.value }))} className="w-full h-9 px-2 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none" />
            </div>
            {/* Stock */}
            <div>
              <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Stock</label>
              <input type="number" value={form.stock} onChange={(e) => setForm((f) => ({ ...f, stock: +e.target.value }))} className="w-full h-9 px-2 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none" />
            </div>
            <div className="flex items-end gap-2 sm:col-span-3">
              <button type="submit" className="h-9 px-5 bg-(--gold) text-[#0A0A0A] text-sm font-semibold rounded-lg hover:bg-(--gold-light) transition-colors flex items-center gap-2">
                <Save className="w-3.5 h-3.5" />
                {editingId ? "Update" : "Add"}
              </button>
              <button type="button" onClick={() => { setShowForm(false); setEditingId(null); }} className="h-9 px-4 text-sm border border-(--border) text-(--text-secondary) rounded-lg hover:border-(--gold)/40 transition-colors">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Variants table */}
      <div className="bg-(--card) rounded-xl border border-(--border) overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-(--border)">
                {["Color", "Size", "Material", "SKU", "Price", "Stock", "Status", ""].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-(--text-muted)">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-(--border)">
              {variants.map((v) => (
                <tr key={v.id} className="hover:bg-(--elevated) transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full border border-(--border)" style={{ backgroundColor: v.colorHex }} />
                      <span className="text-(--text)">{v.color}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-(--text-secondary)">{v.size}</td>
                  <td className="px-4 py-3 text-(--text-secondary)">{v.material}</td>
                  <td className="px-4 py-3 font-mono text-xs text-(--text-muted)">{v.sku}</td>
                  <td className="px-4 py-3 font-semibold text-(--text)">{formatPrice(v.price)}</td>
                  <td className="px-4 py-3 text-(--text-secondary)">{v.stock}</td>
                  <td className="px-4 py-3"><StockStatusBadge status={v.stockStatus} count={v.stock} /></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => startEdit(v)} className="w-7 h-7 flex items-center justify-center rounded-lg text-(--text-muted) hover:text-(--gold) hover:bg-(--elevated) transition-colors">
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => deleteVariant(v.id)} className="w-7 h-7 flex items-center justify-center rounded-lg text-(--text-muted) hover:text-red-400 hover:bg-red-500/10 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {variants.length === 0 && (
          <div className="text-center py-12 text-(--text-muted)">
            <p>No variants yet.</p>
            <button onClick={() => setShowForm(true)} className="mt-3 text-sm text-(--gold) hover:text-(--gold-light)">Add your first variant →</button>
          </div>
        )}
      </div>
    </div>
  );
}
