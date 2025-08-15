import { useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  Home, 
  ShoppingCart, 
  Package, 
  BarChart3, 
  Settings,
  TrendingUp,
  Package2
} from "lucide-react";

export default function Sidebar() {
  const [location, setLocation] = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Dashboard" },
    { path: "/sales", icon: ShoppingCart, label: "Sales" },
    { path: "/purchases", icon: TrendingUp, label: "Purchases" },
    { path: "/inventory", icon: Package, label: "Inventory" },
    { path: "/reports", icon: BarChart3, label: "Reports" },
    { path: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <div className="hidden md:flex md:w-64 md:flex-col">
      <div className="flex flex-col flex-grow pt-5 bg-white overflow-y-auto border-r border-gray-200">
        <div className="flex items-center flex-shrink-0 px-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Package2 className="text-white h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold text-gray-900" data-testid="app-title">
              InventoryMS
            </h1>
          </div>
        </div>
        
        <div className="mt-8 flex-grow flex flex-col">
          <nav className="flex-1 px-2 space-y-1" data-testid="sidebar-navigation">
            {navItems.map((item) => {
              const isActive = location === item.path;
              const Icon = item.icon;
              
              return (
                <button
                  key={item.path}
                  className={cn(
                    "w-full group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive
                      ? "bg-primary text-white"
                      : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                  )}
                  onClick={() => setLocation(item.path)}
                  data-testid={`nav-${item.label.toLowerCase()}`}
                >
                  <Icon
                    className={cn(
                      "mr-3 h-5 w-5 flex-shrink-0",
                      isActive ? "text-white" : "text-gray-400 group-hover:text-gray-500"
                    )}
                  />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}