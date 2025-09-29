import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import {
  Shield,
  MapPin,
  Users,
  AlertTriangle,
  Clock,
  FileText,
  Mic,
  Camera,
  Building2,
  CheckCircle,
  BarChart3,
  Search,
} from "lucide-react";

const QuickActionCard = ({ title, description, icon: Icon, color, onClick }: any) => (
  <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer" onClick={onClick}>
    <div className="flex items-center space-x-3">
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  </Card>
);

const StatCard = ({ title, value, subtitle, status, icon: Icon, trend }: any) => (
  <Card className="p-4 sm:p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
      </div>
      <div className={`p-3 rounded-lg ${status === 'success' ? 'bg-dashboard-success/10' : 
        status === 'warning' ? 'bg-dashboard-warning/10' : 
        status === 'danger' ? 'bg-dashboard-danger/10' : 'bg-dashboard-accent/10'}`}>
        <Icon className={`h-6 w-6 ${status === 'success' ? 'text-dashboard-success' : 
          status === 'warning' ? 'text-dashboard-warning' : 
          status === 'danger' ? 'text-dashboard-danger' : 'text-dashboard-accent'}`} />
      </div>
    </div>
    {trend && (
      <Badge variant="outline" className={`mt-2 ${trend.includes('+') ? 'text-dashboard-success' : ''}`}>
        {trend}
      </Badge>
    )}
  </Card>
);

export default function PoliceDashboard() {
  const { toast } = useToast();
  const navigate = useNavigate();

  const quickActions = [
    {
      title: "Real-time Incident Feed",
      description: "Monitor live incidents with severity filters",
      icon: AlertTriangle,
      color: "bg-red-500",
      onClick: () => navigate("/incident-feed")
    },
    {
      title: "Tourist Location Mapping",
      description: "View tourist locations and plan patrol routes",
      icon: MapPin,
      color: "bg-blue-500",
      onClick: () => toast({
        title: "Location Mapping",
        description: "Interactive tourist mapping and route planning will be added next.",
        duration: 3000,
      })
    },
    {
      title: "Auto FIR Generation",
      description: "Generate FIR drafts from tourist reports",
      icon: FileText,
      color: "bg-green-500",
      onClick: () => toast({
        title: "FIR Generation",
        description: "Automated FIR draft generation system will be implemented.",
        duration: 3000,
      })
    },
    {
      title: "Voice Transcription",
      description: "Convert voice notes to text using browser mic",
      icon: Mic,
      color: "bg-purple-500",
      onClick: () => toast({
        title: "Voice Transcription",
        description: "Voice-to-text transcription feature will be added.",
        duration: 3000,
      })
    },
    {
      title: "Evidence Management",
      description: "Upload and manage photos, videos, documents",
      icon: Camera,
      color: "bg-orange-500",
      onClick: () => toast({
        title: "Evidence Management",
        description: "Evidence upload and management system will be implemented.",
        duration: 3000,
      })
    },
    {
      title: "Cross-Agency Coordination",
      description: "Coordinate with hospitals, NGOs, and admin",
      icon: Building2,
      color: "bg-indigo-500",
      onClick: () => toast({
        title: "Cross-Agency Coordination",
        description: "Inter-agency communication panel will be added.",
        duration: 3000,
      })
    },
    {
      title: "Incident Closure",
      description: "Complete incident workflow with feedback",
      icon: CheckCircle,
      color: "bg-emerald-500",
      onClick: () => toast({
        title: "Incident Closure",
        description: "Incident closure workflow system will be implemented.",
        duration: 3000,
      })
    },
    {
      title: "Incident Heatmap",
      description: "Visual heatmap for patrol planning",
      icon: BarChart3,
      color: "bg-pink-500",
      onClick: () => toast({
        title: "Incident Heatmap",
        description: "Interactive incident heatmap will be added.",
        duration: 3000,
      })
    }
  ];

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-foreground">Police Dashboard</h1>
          <p className="text-sm sm:text-base text-muted-foreground">First responder incident handling and tourist safety management</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-dashboard-success rounded-full animate-pulse"></div>
            <span className="text-sm text-muted-foreground">Active Patrol</span>
          </div>
          <Badge variant="default" className="bg-blue-500">
            Officer Singh
          </Badge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Active Incidents"
          value="8"
          subtitle="3 high priority"
          status="danger"
          icon={AlertTriangle}
          trend="+2 today"
        />
        <StatCard
          title="Tourists Monitored"
          value="1,247"
          subtitle="In your zone"
          status="success"
          icon={Users}
          trend="+15.2%"
        />
        <StatCard
          title="Response Time"
          value="2.3m"
          subtitle="Average"
          status="warning"
          icon={Clock}
          trend="-8.5%"
        />
        <StatCard
          title="FIRs Generated"
          value="12"
          subtitle="This week"
          status="success"
          icon={FileText}
          trend="+3 this week"
        />
      </div>

      {/* Quick Actions Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Quick Actions</h2>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                placeholder="Search actions..." 
                className="pl-10 pr-4 py-2 bg-secondary border border-border rounded-md text-sm w-48"
              />
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <QuickActionCard key={index} {...action} />
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm font-medium">New incident reported at Red Fort Area</p>
              <p className="text-xs text-muted-foreground">2 minutes ago • Tourist ID: TS-2024-8847</p>
            </div>
            <Badge variant="destructive">High Priority</Badge>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm font-medium">FIR generated for incident #INC-2024-156</p>
              <p className="text-xs text-muted-foreground">15 minutes ago • Auto-generated</p>
            </div>
            <Badge variant="secondary">Medium Priority</Badge>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm font-medium">Incident #INC-2024-154 resolved successfully</p>
              <p className="text-xs text-muted-foreground">1 hour ago • Tourist feedback: 5/5</p>
            </div>
            <Badge variant="default">Resolved</Badge>
          </div>
        </div>
      </Card>
    </div>
  );
}
