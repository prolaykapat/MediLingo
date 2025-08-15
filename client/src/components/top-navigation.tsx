import { Bell, Search, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";

export default function TopNavigation() {
  const { data: dashboardStats } = useQuery({
    queryKey: ["/api/dashboard-stats"],
  });

  const notificationCount = dashboardStats?.lowStockItems || 0;

  return (
    <header className="bg-white shadow-sm border-b border-gray-200" data-testid="top-navigation">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" data-testid="mobile-menu-button">
              <Menu className="h-5 w-5" />
            </Button>
          </div>

          {/* Search */}
          <div className="flex-1 flex justify-center px-2 lg:ml-6 lg:justify-start">
            <div className="max-w-lg w-full lg:max-w-xs">
              <label htmlFor="search" className="sr-only">
                Search
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <Input
                  id="search"
                  name="search"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm"
                  placeholder="Search products, orders..."
                  type="search"
                  data-testid="search-input"
                />
              </div>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <Button
              variant="ghost"
              size="sm"
              className="relative p-2 rounded-full hover:bg-gray-50 transition-colors"
              data-testid="notifications-button"
            >
              <Bell className="h-5 w-5 text-gray-500" />
              {notificationCount > 0 && (
                <Badge
                  className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center p-0 min-w-0"
                  data-testid="notification-badge"
                >
                  {notificationCount}
                </Badge>
              )}
            </Button>

            {/* User menu */}
            <div className="flex items-center space-x-3">
              <div className="hidden lg:block text-right">
                <p className="text-sm font-medium text-gray-900" data-testid="user-name">
                  Admin User
                </p>
                <p className="text-xs text-gray-500" data-testid="user-role">
                  Administrator
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="p-2 rounded-full hover:bg-gray-50 transition-colors"
                data-testid="user-menu-button"
              >
                <User className="h-6 w-6 text-gray-500" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}