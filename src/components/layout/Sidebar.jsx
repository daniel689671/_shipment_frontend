import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Users,
  CreditCard,
  BarChart3,
  MapPin,
  MessageSquare,
  UserCog,
  FileText,
  Map,
  ClipboardList,
  Bell,
  Settings,
  UserCircle2, //  NEW icon for Admin Profile
  UsersRound, //  NEW icon for Customers
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Shipments", icon: Package },
  { name: "Users", icon: Users },
  { name: "Customers", icon: UsersRound }, 
  { name: "Payments", icon: CreditCard },
  { name: "Reports", icon: BarChart3 },
  { name: "Branches", icon: MapPin },
  { name: "Messages", icon: MessageSquare },
  { name: "Agents", icon: UserCog },
  { name: "Content Management", icon: FileText },
  { name: "Tracking Logs", icon: Map },
  { name: "Audit Logs", icon: ClipboardList },
  { name: "Notifications", icon: Bell },
  { name: "Admin Profile", icon: UserCircle2 }, 
  { name: "Settings", icon: Settings },
];

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  return (
    <aside className="w-64 bg-blue-800 text-white flex flex-col min-h-screen">
      {/* Logo / Title */}
      <div className="px-6 py-6 text-2xl font-bold border-b border-blue-700">
        Online Admin
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1">
        {menuItems.map(({ name, icon: Icon }) => {
          const path = name.toLowerCase().replace(/\s+/g, "-");
          return (
            <NavLink
              key={name}
              to={`/${path}`}
              onClick={() => setActive(name)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-lg font-medium transition ${
                  isActive || active === name
                    ? "bg-blue-700"
                    : "hover:bg-blue-700"
                }`
              }
            >
              <Icon size={18} />
              <span>{name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-blue-800 text-sm text-blue-100">
        © 2025 Online Courier
      </div>
    </aside>
  );
}
