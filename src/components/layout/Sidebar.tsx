import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingCart,
  Users,
  Warehouse,
  BarChart3,
  Settings,
  ChevronRight,
  X,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/products", label: "Products", icon: Package },
  { href: "/categories", label: "Categories", icon: Tags },
  { href: "/orders", label: "Orders", icon: ShoppingCart },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/inventory", label: "Inventory", icon: Warehouse },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        style={{ width: "var(--sidebar-w)" }}
        className={cn(
          "fixed top-0 left-0 h-full z-50 flex flex-col",
          "bg-(--sidebar-bg) border-r border-(--border)",
          "transition-transform duration-300 ease-in-out",
          "lg:translate-x-0 lg:z-auto",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-(--border) shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 shrink-0">
              <img src="/logo.png" alt="Vala Mahal" className="w-full h-full object-contain" />
            </div>
            <div>
              <span
                className="text-sm font-bold uppercase tracking-[0.1em]"
                style={{
                  fontFamily: "'Cinzel', 'Trajan Pro', Georgia, serif",
                  background: "linear-gradient(135deg, #E8C97A, #C9A84C)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Vala Mahal
              </span>
              <div className="text-[9px] text-(--text-muted) uppercase tracking-wider leading-none">
                Admin Portal
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden w-7 h-7 flex items-center justify-center rounded-lg text-(--text-muted) hover:text-(--text) hover:bg-(--elevated) transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <div className="space-y-0.5">
            {navItems.map(({ href, label, icon: Icon }) => (
              <NavLink
                key={href}
                to={href}
                className={({ isActive }) =>
                  cn(
                    "group flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all duration-150",
                    isActive
                      ? "bg-(--gold-muted) text-(--gold-light) font-medium"
                      : "text-(--text-secondary) hover:bg-(--surface) hover:text-(--text)"
                  )
                }
                onClick={onClose}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  {label}
                </div>
                <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-50 transition-opacity" />
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-(--border) shrink-0">
          <a
            href="http://localhost:3000"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-(--text-secondary) hover:text-(--gold) hover:bg-(--surface) transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            View Website
          </a>
        </div>
      </aside>
    </>
  );
}
