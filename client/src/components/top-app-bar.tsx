import { Bell, Brain, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";

export default function TopAppBar() {
  const { data: dashboardStats } = useQuery({
    queryKey: ["/api/dashboard-stats"],
  });

  const notificationCount = dashboardStats?.upcomingReminders || 0;

  return (
    <header className="bg-surface shadow-sm border-b border-gray-100 sticky top-0 z-50" data-testid="top-app-bar">
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Brain className="text-white h-4 w-4" />
          </div>
          <h1 className="text-lg font-semibold text-text-primary" data-testid="app-title">
            LinguaMed
          </h1>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button 
            variant="ghost" 
            size="sm"
            className="relative p-2 rounded-full hover:bg-gray-50 transition-colors"
            data-testid="button-notifications"
          >
            <Bell className="h-5 w-5 text-text-secondary" />
            {notificationCount > 0 && (
              <Badge 
                className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-xs rounded-full flex items-center justify-center p-0 min-w-0"
                data-testid="notification-badge"
              >
                {notificationCount}
              </Badge>
            )}
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm"
            className="p-2 rounded-full hover:bg-gray-50 transition-colors"
            data-testid="button-profile"
          >
            <User className="h-5 w-5 text-text-secondary" />
          </Button>
        </div>
      </div>
    </header>
  );
}
