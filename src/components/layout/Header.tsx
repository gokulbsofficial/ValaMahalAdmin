import { useLocation } from "react-router-dom";
import { Menu, Bell, Search, ChevronRight } from "lucide-react";
import { getInitials } from "@/lib/utils";

const routeLabels: Record<string, string[]> = {
  "/dashboard":  ["Dashboard"],
  "/products":   ["Products"],
  "/categories": ["Categories"],
  "/orders":     ["Orders"],
  "/customers":  ["Customers"],
  "/inventory":  ["Inventory"],
  "/reports":    ["Reports"],
  "/settings":   ["Settings"],
};

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { pathname } = useLocation();

  const breadcrumb = Object.entries(routeLabels).find(([k]) =>
    pathname.startsWith(k)
  )?.[1] ?? ["Admin"];

  return (
    <header
      style={{ height: "var(--header-h)" }}
      className="sticky top-0 z-30 flex items-center justify-between gap-4 px-4 sm:px-6 bg-(--surface) border-b border-(--border) shrink-0"
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg text-(--text-secondary) hover:text-(--text) hover:bg-(--elevated) transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Breadcrumb */}
        <nav className="hidden sm:flex items-center gap-1.5 text-sm">
          <span className="text-(--text-muted)">Admin</span>
          <ChevronRight className="w-3.5 h-3.5 text-(--text-muted)" />
          {breadcrumb.map((segment, i) => (
            <span
              key={i}
              className={
                i === breadcrumb.length - 1
                  ? "font-medium text-(--text)"
                  : "text-(--text-muted)"
              }
            >
              {segment}
            </span>
          ))}
        </nav>

        <span className="sm:hidden font-semibold text-(--text)">
          {breadcrumb[breadcrumb.length - 1]}
        </span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <button className="hidden md:flex items-center gap-2 h-9 px-3 rounded-lg bg-(--card) border border-(--border) text-sm text-(--text-muted) hover:border-(--gold)/40 transition-colors min-w-[180px]">
          <Search className="w-3.5 h-3.5" />
          Search...
          <kbd className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-(--elevated) text-(--text-muted) border border-(--border)">
            âŒ˜K
          </kbd>
        </button>

        {/* Notifications */}
        <button className="relative w-9 h-9 flex items-center justify-center rounded-lg text-(--text-secondary) hover:text-(--gold) hover:bg-(--elevated) transition-colors">
          <Bell className="w-4.5 h-4.5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-(--gold) rounded-full" />
        </button>

        {/* Avatar */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-(--border)">
          <div className="w-8 h-8 rounded-full bg-(--gold-muted) border border-(--gold)/30 flex items-center justify-center">
            <span className="text-xs font-bold text-(--gold)">
              {getInitials("Admin User")}
            </span>
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-(--text) leading-none">Admin</p>
            <p className="text-[10px] text-(--text-muted) mt-0.5">Store Manager</p>
          </div>
        </div>
      </div>
    </header>
  );
}
