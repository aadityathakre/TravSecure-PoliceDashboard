import { Search, Bell, Settings, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

interface HeaderProps {
  onMenuClick?: () => void;
}

export const Header = ({ onMenuClick }: HeaderProps) => {
  return (
    <header className="h-16 bg-card border-b border-border px-4 sm:px-6 flex items-center justify-between">
      {/* Mobile menu button and System Status */}
      <div className="flex items-center space-x-4">
        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="sm"
          className="lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5" />
        </Button>
        
        {/* System Status */}
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-dashboard-success rounded-full animate-pulse"></div>
          <span className="text-sm text-muted-foreground hidden sm:inline">Police System Active</span>
        </div>
      </div>

      {/* Search - Hidden on mobile, visible on tablet+ */}
      <div className="hidden md:flex flex-1 max-w-md mx-4 lg:mx-8">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search incidents, tourists..."
            className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-md text-sm"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-2 sm:space-x-4">
        {/* Theme Toggle */}
        <ThemeToggle />
        
        {/* Notifications */}
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-4 w-4" />
          <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-status-critical text-white text-xs">
            3
          </Badge>
        </Button>

        {/* Settings - Hidden on mobile */}
        <Button variant="ghost" size="sm" className="hidden sm:flex">
          <Settings className="h-4 w-4" />
        </Button>

        {/* User Profile - Responsive */}
        <div className="flex items-center space-x-2 sm:space-x-3 pl-2 sm:pl-4 border-l border-border">
          <div className="text-right text-sm hidden sm:block">
            <div className="font-medium">Officer Singh</div>
            <div className="text-muted-foreground">Patrol Officer</div>
          </div>
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-primary-foreground" />
          </div>
        </div>
      </div>
    </header>
  );
};
