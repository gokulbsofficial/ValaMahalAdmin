import { useState } from "react";
import { Plus, Edit, Trash2, Search } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { categories as allCategories } from "@/lib/data/mock";
import type { Category } from "@/lib/data/types";

export function CategoryList() {
  const [categories, setCategories] = useState<Category[]>(allCategories);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", slug: "", description: "", featured: false });
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = categories.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.slug.includes(search.toLowerCase())
  );

  function handleNameChange(name: string) {
    setForm((f) => ({ ...f, name, slug: name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") }));
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (editingId) {
      setCategories((cats) => cats.map((c) => c.id === editingId ? { ...c, ...form } : c));
    } else {
      const newCat: Category = {
        id: `cat-${Date.now()}`,
        name: form.name,
        slug: form.slug,
        description: form.description,
        image: `https://picsum.photos/seed/${form.slug}/200/200`,
        productCount: 0,
        featured: form.featured,
      };
      setCategories((cats) => [...cats, newCat]);
    }
    setShowForm(false);
    setEditingId(null);
    setForm({ name: "", slug: "", description: "", featured: false });
  }

  function startEdit(cat: Category) {
    setEditingId(cat.id);
    setForm({ name: cat.name, slug: cat.slug, description: cat.description ?? "", featured: cat.featured });
    setShowForm(true);
  }

  function handleDelete(id: string) {
    setCategories((cats) => cats.filter((c) => c.id !== id));
    setDeleteId(null);
  }

  return (
    <div>
      <PageHeader
        title="Categories"
        subtitle={`${categories.length} categories`}
        action={
          <button
            onClick={() => { setEditingId(null); setForm({ name: "", slug: "", description: "", featured: false }); setShowForm(true); }}
            className="flex items-center gap-2 h-9 px-4 text-sm font-semibold bg-(--gold) text-[#0A0A0A] rounded-lg hover:bg-(--gold-light) transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Category
          </button>
        }
      />

      {/* Inline form */}
      {showForm && (
        <div className="bg-(--card) rounded-xl border border-(--gold)/30 p-5 mb-5">
          <h3 className="text-sm font-semibold text-(--text) mb-4">{editingId ? "Edit Category" : "Add New Category"}</h3>
          <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Category Name *</label>
              <input type="text" value={form.name} onChange={(e) => handleNameChange(e.target.value)} required className="w-full h-9 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Slug</label>
              <input type="text" value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} className="w-full h-9 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text-muted) font-mono focus:border-(--gold)/60 focus:outline-none" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Description</label>
              <input type="text" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className="w-full h-9 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none" />
            </div>
            <div className="flex items-center gap-2 sm:col-span-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.featured} onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))} className="accent-(--gold) w-4 h-4" />
                <span className="text-sm text-(--text-secondary)">Featured on homepage</span>
              </label>
              <div className="ml-auto flex gap-2">
                <button type="submit" className="h-9 px-5 bg-(--gold) text-[#0A0A0A] text-sm font-semibold rounded-lg hover:bg-(--gold-light) transition-colors">{editingId ? "Update" : "Create"}</button>
                <button type="button" onClick={() => { setShowForm(false); setEditingId(null); }} className="h-9 px-4 text-sm border border-(--border) text-(--text-secondary) rounded-lg hover:border-(--gold)/40 transition-colors">Cancel</button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Search */}
      <div className="relative max-w-xs mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-(--text-muted)" />
        <input type="text" placeholder="Search categories..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full h-9 pl-9 pr-3 text-sm bg-(--card) border border-(--border) rounded-lg text-(--text) placeholder:text-(--text-muted) focus:border-(--gold)/60 focus:outline-none" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((cat) => (
          <div key={cat.id} className="bg-(--card) rounded-xl border border-(--border) overflow-hidden group hover:border-(--gold)/30 transition-colors">
            <div className="relative h-36 bg-(--elevated)">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              {cat.featured && (
                <span className="absolute top-2 right-2 px-2 py-0.5 text-[10px] font-bold bg-(--gold) text-[#0A0A0A] rounded-full uppercase tracking-wide">Featured</span>
              )}
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-(--text)">{cat.name}</h3>
                  <p className="text-xs font-mono text-(--text-muted) mt-0.5">{cat.slug}</p>
                </div>
                <span className="text-xs text-(--text-muted) bg-(--elevated) px-2 py-0.5 rounded-full shrink-0">{cat.productCount} products</span>
              </div>
              {cat.description && <p className="text-xs text-(--text-secondary) mt-2 line-clamp-2">{cat.description}</p>}
              <div className="flex gap-2 mt-3 pt-3 border-t border-(--border)">
                <button onClick={() => startEdit(cat)} className="flex-1 h-8 text-xs flex items-center justify-center gap-1 text-(--text-secondary) border border-(--border) rounded-lg hover:text-(--gold) hover:border-(--gold)/40 transition-colors">
                  <Edit className="w-3 h-3" /> Edit
                </button>
                {deleteId === cat.id ? (
                  <div className="flex gap-1">
                    <button onClick={() => handleDelete(cat.id)} className="h-8 px-3 text-xs bg-red-500/15 text-red-400 rounded-lg border border-red-500/30 hover:bg-red-500/25 transition-colors">Confirm</button>
                    <button onClick={() => setDeleteId(null)} className="h-8 px-2 text-xs border border-(--border) text-(--text-muted) rounded-lg">No</button>
                  </div>
                ) : (
                  <button onClick={() => setDeleteId(cat.id)} className="h-8 px-3 text-xs flex items-center justify-center gap-1 text-(--text-muted) border border-(--border) rounded-lg hover:text-red-400 hover:border-red-500/30 transition-colors">
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
