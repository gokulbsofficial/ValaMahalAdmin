import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Upload, X, Save } from "lucide-react";
import { products, categories } from "@/lib/data/mock";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/data/types";

type ProductFormState = {
  name: string;
  slug: string;
  description: string;
  categoryId: string;
  basePrice: number;
  comparePrice?: number;
  status: "draft" | "published";
  metaTitle: string;
  metaDescription: string;
  isFeatured: boolean;
  isTrending: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
};

export function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const existing = id && id !== "new" ? products.find((p) => p.id === id) : null;
  const isEdit = !!existing;

  const [form, setForm] = useState<ProductFormState>({
    name: existing?.name ?? "",
    slug: existing?.slug ?? "",
    description: existing?.description ?? "",
    categoryId: existing?.categoryId ?? "",
    basePrice: existing?.basePrice ?? 0,
    comparePrice: existing?.comparePrice ?? undefined,
    status: existing?.status ?? "draft",
    metaTitle: (existing as Product & { metaTitle?: string })?.metaTitle ?? "",
    metaDescription: (existing as Product & { metaDescription?: string })?.metaDescription ?? "",
    isFeatured: existing?.isFeatured ?? false,
    isTrending: existing?.isTrending ?? false,
    isNewArrival: existing?.isNewArrival ?? false,
    isBestSeller: existing?.isBestSeller ?? false,
  });
  const [saved, setSaved] = useState(false);

  function handleNameChange(name: string) {
    setForm((f) => ({
      ...f,
      name,
      slug: name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
    }));
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => { setSaved(false); navigate("/products"); }, 1500);
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate("/products")}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-(--text-muted) hover:text-(--text) hover:bg-(--elevated) transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-(--text)">{isEdit ? "Edit Product" : "Add New Product"}</h1>
          <p className="text-xs text-(--text-muted)">{isEdit ? existing?.name : "Fill in the details below"}</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Main */}
        <div className="lg:col-span-2 space-y-5">
          {/* Basic Info */}
          <div className="bg-(--card) rounded-xl border border-(--border) p-5">
            <h2 className="text-sm font-semibold text-(--text) mb-4">Basic Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Product Name *</label>
                <input type="text" value={form.name} onChange={(e) => handleNameChange(e.target.value)} required className="w-full h-10 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Slug</label>
                <input type="text" value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} className="w-full h-10 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text-muted) font-mono focus:border-(--gold)/60 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Description</label>
                <textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={4} className="w-full px-3 py-2 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) resize-none focus:border-(--gold)/60 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Category *</label>
                <select value={form.categoryId} onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))} className="w-full h-10 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none appearance-none cursor-pointer">
                  <option value="">Select category</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-(--card) rounded-xl border border-(--border) p-5">
            <h2 className="text-sm font-semibold text-(--text) mb-4">Pricing</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Base Price (₹) *</label>
                <input type="number" value={form.basePrice} onChange={(e) => setForm((f) => ({ ...f, basePrice: +e.target.value }))} className="w-full h-10 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Compare Price (₹)</label>
                <input type="number" value={form.comparePrice} onChange={(e) => setForm((f) => ({ ...f, comparePrice: +e.target.value }))} className="w-full h-10 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none" />
              </div>
            </div>
          </div>

          {/* Media */}
          <div className="bg-(--card) rounded-xl border border-(--border) p-5">
            <h2 className="text-sm font-semibold text-(--text) mb-4">Product Images</h2>
            <div className="flex flex-wrap gap-3">
              {existing?.images.map((img, i) => (
                <div key={i} className="relative group w-20 h-20 rounded-lg overflow-hidden bg-(--elevated) border border-(--border)">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <button type="button" className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="w-20 h-20 rounded-lg border-2 border-dashed border-(--border) flex flex-col items-center justify-center gap-1 text-(--text-muted) hover:border-(--gold)/50 hover:text-(--gold) transition-colors"
              >
                <Upload className="w-5 h-5" />
                <span className="text-[10px]">Upload</span>
              </button>
            </div>
          </div>

          {/* SEO */}
          <div className="bg-(--card) rounded-xl border border-(--border) p-5">
            <h2 className="text-sm font-semibold text-(--text) mb-4">SEO</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Meta Title</label>
                <input type="text" value={form.metaTitle} onChange={(e) => setForm((f) => ({ ...f, metaTitle: e.target.value }))} className="w-full h-10 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Meta Description</label>
                <textarea value={form.metaDescription} onChange={(e) => setForm((f) => ({ ...f, metaDescription: e.target.value }))} rows={2} className="w-full px-3 py-2 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) resize-none focus:border-(--gold)/60 focus:outline-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Status */}
          <div className="bg-(--card) rounded-xl border border-(--border) p-5">
            <h2 className="text-sm font-semibold text-(--text) mb-4">Status</h2>
            <div className="flex flex-col gap-2">
              {(["draft", "published"] as const).map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => setForm((f) => ({ ...f, status: s }))}
                  className={cn(
                    "h-9 px-3 text-sm rounded-lg border font-medium capitalize transition-colors text-left flex items-center gap-2",
                    form.status === s
                      ? "bg-(--gold) text-[#0A0A0A] border-(--gold)"
                      : "border-(--border) text-(--text-muted) hover:border-(--gold)/40"
                  )}
                >
                  <div className={cn("w-2 h-2 rounded-full", form.status === s ? "bg-[#0A0A0A]" : s === "published" ? "bg-emerald-400" : "bg-(--text-muted)")} />
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Labels */}
          <div className="bg-(--card) rounded-xl border border-(--border) p-5">
            <h2 className="text-sm font-semibold text-(--text) mb-4">Labels</h2>
            <div className="space-y-2">
              {(
                [
                  { key: "isFeatured", label: "Featured" },
                  { key: "isTrending", label: "Trending" },
                  { key: "isNewArrival", label: "New Arrival" },
                  { key: "isBestSeller", label: "Best Seller" },
                ] as const
              ).map(({ key, label }) => (
                <label key={key} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form[key]}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.checked }))}
                    className="accent-(--gold) w-4 h-4"
                  />
                  <span className="text-sm text-(--text-secondary)">{label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2">
            <button
              type="submit"
              className={cn(
                "w-full h-10 flex items-center justify-center gap-2 text-sm font-semibold rounded-lg transition-colors",
                saved ? "bg-emerald-500 text-white" : "bg-(--gold) text-[#0A0A0A] hover:bg-(--gold-light)"
              )}
            >
              <Save className="w-4 h-4" />
              {saved ? "Saved!" : isEdit ? "Update Product" : "Create Product"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="w-full h-10 text-sm text-(--text-secondary) border border-(--border) rounded-lg hover:border-(--gold)/40 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
