import { useState } from "react";
import { Save, Store, Truck, Shield, Bell } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { cn } from "@/lib/utils";

type Tab = "store" | "shipping" | "notifications" | "security";

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "store", label: "Store Info", icon: <Store className="w-4 h-4" /> },
  { id: "shipping", label: "Shipping", icon: <Truck className="w-4 h-4" /> },
  { id: "notifications", label: "Notifications", icon: <Bell className="w-4 h-4" /> },
  { id: "security", label: "Security", icon: <Shield className="w-4 h-4" /> },
];

export function Settings() {
  const [activeTab, setActiveTab] = useState<Tab>("store");
  const [saved, setSaved] = useState(false);

  const [storeSettings, setStoreSettings] = useState({
    storeName: "Vala Mahal",
    tagline: "Elegance in Every Bangle",
    email: "hello@valamahal.com",
    phone: "+91 9876543210",
    address: "123 Jewellery Market, Mumbai, Maharashtra",
    currency: "INR",
    timezone: "Asia/Kolkata",
  });

  const [shippingSettings, setShippingSettings] = useState({
    freeShippingThreshold: 999,
    standardShippingCharge: 49,
    expressShippingCharge: 99,
    estimatedDays: "3-5",
    expressEstimatedDays: "1-2",
  });

  const [notifications, setNotifications] = useState({
    newOrderEmail: true,
    lowStockAlert: true,
    customerSignup: false,
    orderShipped: true,
    lowStockThreshold: 5,
    alertEmail: "admin@valamahal.com",
  });

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div>
      <PageHeader title="Settings" subtitle="Configure your store preferences" />

      <div className="flex flex-col lg:flex-row gap-5">
        {/* Sidebar tabs */}
        <div className="lg:w-56 shrink-0">
          <div className="bg-(--card) rounded-xl border border-(--border) overflow-hidden">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors text-left border-b border-(--border) last:border-0",
                  activeTab === tab.id
                    ? "bg-(--gold)/10 text-(--gold) border-l-2 border-l-(--gold)"
                    : "text-(--text-secondary) hover:bg-(--elevated)"
                )}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <form onSubmit={handleSave}>
            {activeTab === "store" && (
              <div className="bg-(--card) rounded-xl border border-(--border) p-6 space-y-5">
                <h2 className="text-sm font-semibold text-(--text)">Store Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: "Store Name", key: "storeName" },
                    { label: "Tagline", key: "tagline" },
                    { label: "Support Email", key: "email" },
                    { label: "Phone", key: "phone" },
                  ].map(({ label, key }) => (
                    <div key={key}>
                      <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">{label}</label>
                      <input
                        type="text"
                        value={(storeSettings as Record<string, string>)[key]}
                        onChange={(e) => setStoreSettings((s) => ({ ...s, [key]: e.target.value }))}
                        className="w-full h-10 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none"
                      />
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Business Address</label>
                    <input
                      type="text"
                      value={storeSettings.address}
                      onChange={(e) => setStoreSettings((s) => ({ ...s, address: e.target.value }))}
                      className="w-full h-10 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Currency</label>
                    <select value={storeSettings.currency} onChange={(e) => setStoreSettings((s) => ({ ...s, currency: e.target.value }))} className="w-full h-10 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none appearance-none">
                      <option value="INR">INR — Indian Rupee</option>
                      <option value="USD">USD — US Dollar</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Timezone</label>
                    <select value={storeSettings.timezone} onChange={(e) => setStoreSettings((s) => ({ ...s, timezone: e.target.value }))} className="w-full h-10 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none appearance-none">
                      <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                      <option value="UTC">UTC</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="bg-(--card) rounded-xl border border-(--border) p-6 space-y-5">
                <h2 className="text-sm font-semibold text-(--text)">Shipping Configuration</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: "Free Shipping Threshold (₹)", key: "freeShippingThreshold", type: "number" },
                    { label: "Standard Shipping Charge (₹)", key: "standardShippingCharge", type: "number" },
                    { label: "Express Shipping Charge (₹)", key: "expressShippingCharge", type: "number" },
                    { label: "Standard Delivery Days", key: "estimatedDays", type: "text" },
                    { label: "Express Delivery Days", key: "expressEstimatedDays", type: "text" },
                  ].map(({ label, key, type }) => (
                    <div key={key}>
                      <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">{label}</label>
                      <input
                        type={type}
                        value={(shippingSettings as Record<string, string | number>)[key]}
                        onChange={(e) => setShippingSettings((s) => ({ ...s, [key]: type === "number" ? +e.target.value : e.target.value }))}
                        className="w-full h-10 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
                <div className="p-3 rounded-lg bg-(--gold)/10 border border-(--gold)/20 text-sm text-(--text-secondary)">
                  Orders above ₹{shippingSettings.freeShippingThreshold} will qualify for free standard shipping.
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="bg-(--card) rounded-xl border border-(--border) p-6 space-y-5">
                <h2 className="text-sm font-semibold text-(--text)">Notification Preferences</h2>
                <div>
                  <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Alert Email</label>
                  <input
                    type="email"
                    value={notifications.alertEmail}
                    onChange={(e) => setNotifications((n) => ({ ...n, alertEmail: e.target.value }))}
                    className="w-full sm:w-72 h-10 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none"
                  />
                </div>
                <div className="space-y-3">
                    {(
                [
                  { key: "newOrderEmail", label: "New order placed", desc: "Receive email on every new order" },
                  { key: "lowStockAlert", label: "Low stock alert", desc: `Alert when stock falls below ${notifications.lowStockThreshold}` },
                  { key: "customerSignup", label: "New customer signup", desc: "Notify on new customer registration" },
                  { key: "orderShipped", label: "Order shipped confirmation", desc: "Confirm when shipment is dispatched" },
                ] as const
              ).map(({ key, label, desc }) => (
                <label key={key} className="flex items-center justify-between gap-4 p-3 rounded-lg bg-(--elevated) cursor-pointer">
                  <div>
                    <p className="text-sm font-medium text-(--text)">{label}</p>
                    <p className="text-xs text-(--text-muted)">{desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications[key]}
                    onChange={(e) => setNotifications((n) => ({ ...n, [key]: e.target.checked }))}
                    className="accent-(--gold) w-4 h-4 shrink-0"
                  />
                </label>
              ))}
                </div>
                <div>
                  <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Low Stock Threshold (units)</label>
                  <input type="number" value={notifications.lowStockThreshold} onChange={(e) => setNotifications((n) => ({ ...n, lowStockThreshold: +e.target.value }))} className="w-24 h-10 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none" />
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="bg-(--card) rounded-xl border border-(--border) p-6 space-y-5">
                <h2 className="text-sm font-semibold text-(--text)">Security Settings</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Current Password</label>
                    <input type="password" placeholder="••••••••" className="w-full sm:w-72 h-10 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">New Password</label>
                    <input type="password" placeholder="Min. 8 characters" className="w-full sm:w-72 h-10 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-(--text-secondary) mb-1.5">Confirm New Password</label>
                    <input type="password" placeholder="Repeat password" className="w-full sm:w-72 h-10 px-3 text-sm bg-(--elevated) border border-(--border) rounded-lg text-(--text) focus:border-(--gold)/60 focus:outline-none" />
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-(--text-secondary)">
                  Use a strong password with at least 8 characters, including uppercase, lowercase, numbers and symbols.
                </div>
              </div>
            )}

            <div className="mt-4">
              <button
                type="submit"
                className={cn(
                  "h-10 px-6 flex items-center gap-2 text-sm font-semibold rounded-lg transition-colors",
                  saved ? "bg-emerald-500 text-white" : "bg-(--gold) text-[#0A0A0A] hover:bg-(--gold-light)"
                )}
              >
                <Save className="w-4 h-4" />
                {saved ? "Saved!" : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
