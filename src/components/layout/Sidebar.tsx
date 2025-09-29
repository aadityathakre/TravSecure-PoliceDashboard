import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import {
  Shield,
  AlertTriangle,
  MapPin,
  Users,
  FileText,
  Mic,
  Camera,
  Building2,
  CheckCircle,
  BarChart3,
  Menu,
  X,
  Radio,
} from "lucide-react";

const navigationItems = [
  {
    title: "Police Dashboard",
    href: "/",
    icon: Shield,
  },
  {
    title: "Incident Feed",
    href: "/incident-feed",
    icon: AlertTriangle,
    badge: "3",
  },
  {
    title: "Tourist Mapping",
    href: "/tourist-mapping",
    icon: MapPin,
  },
  {
    title: "FIR Generation",
    href: "/fir-generation",
    icon: FileText,
  },
  {
    title: "Voice Notes",
    href: "/voice-notes",
    icon: Mic,
  },
  {
    title: "Evidence Management",
    href: "/evidence",
    icon: Camera,
  },
  {
    title: "Agency Coordination",
    href: "/coordination",
    icon: Building2,
  },
  {
    title: "Incident Closure",
    href: "/incident-closure",
    icon: CheckCircle,
  },
  {
    title: "Incident Heatmap",
    href: "/heatmap",
    icon: BarChart3,
  },
];

interface SidebarProps {
  onClose?: () => void;
}

export const Sidebar = ({ onClose }: SidebarProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const { toast } = useToast();

  return (
    <div
      className={cn(
        "h-full bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-300",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-lg font-bold text-sidebar-foreground">Police Dashboard</h1>
                <p className="text-xs text-muted-foreground">TravSecure</p>
              </div>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 rounded-md hover:bg-sidebar-accent text-sidebar-foreground"
          >
            {isCollapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Live Status */}
      <div className="p-4 border-b border-sidebar-border">
        {!isCollapsed ? (
          <div>
            <h3 className="text-sm font-semibold text-sidebar-foreground mb-2">Live Status</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Active Incidents</span>
                <span className="text-sidebar-foreground font-mono">8</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tourists Monitored</span>
                <span className="text-dashboard-success font-mono">1,247</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-1">
            <div className="w-2 h-2 bg-dashboard-success rounded-full animate-pulse"></div>
            <span className="text-xs text-sidebar-foreground">8</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-1">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => onClose?.()}
                className={cn(
                  "flex items-center space-x-3 px-3 py-2 rounded-md text-sm transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent",
                  isCollapsed && "justify-center"
                )}
              >
                <item.icon className="h-4 w-4 flex-shrink-0" />
                {!isCollapsed && (
                  <>
                    <span className="flex-1">{item.title}</span>
                    {item.badge && (
                      <span className="bg-status-critical text-white text-xs px-1.5 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Emergency Actions */}
      <div className="p-4 border-t border-sidebar-border">
        {!isCollapsed ? (
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-sidebar-foreground mb-2">Emergency Actions</h3>
            <button 
              className="w-full bg-status-critical hover:bg-status-critical/90 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
              onClick={() => toast({
                title: "Emergency Response",
                description: "Emergency response system will be implemented in the next feature.",
                duration: 4000,
              })}
            >
              Emergency Response
            </button>
            <button 
              className="w-full bg-status-warning hover:bg-status-warning/90 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
              onClick={() => toast({
                title: "Backup Request",
                description: "Backup request system will be added in the next feature.",
                duration: 4000,
              })}
            >
              Request Backup
            </button>
          </div>
        ) : (
          <div className="flex flex-col space-y-2">
            <button 
              className="p-2 bg-status-critical hover:bg-status-critical/90 text-white rounded-md"
              onClick={() => toast({
                title: "Emergency Response",
                description: "Emergency response functionality will be added.",
                duration: 3000,
              })}
            >
              <Radio className="h-4 w-4" />
            </button>
            <button 
              className="p-2 bg-status-warning hover:bg-status-warning/90 text-white rounded-md"
              onClick={() => toast({
                title: "Backup Request",
                description: "Backup request functionality will be added.",
                duration: 3000,
              })}
            >
              <AlertTriangle className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* System Health */}
      <div className="p-4 border-t border-sidebar-border">
        {!isCollapsed ? (
          <div>
            <h3 className="text-sm font-semibold text-sidebar-foreground mb-2">System Health</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">GPS Accuracy</span>
                <span className="text-dashboard-success">98.7%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Network Coverage</span>
                <span className="text-dashboard-success">99.2%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Response Time</span>
                <span className="text-dashboard-success">&lt; 2s</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="w-2 h-2 bg-dashboard-success rounded-full"></div>
          </div>
        )}
      </div>
    </div>
  );
};
