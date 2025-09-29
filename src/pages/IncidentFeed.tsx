import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  AlertTriangle,
  Clock,
  MapPin,
  User,
  Phone,
  MessageSquare,
  Eye,
  CheckCircle,
  X,
  Filter,
  Search,
  RefreshCw,
  Bell,
  Shield,
  Camera,
  FileText,
} from "lucide-react";

const IncidentCard = ({ incident }: any) => {
  const { toast } = useToast();
  
  return (
    <Card className="p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start space-x-3">
          <div className={`p-2 rounded-lg ${
            incident.severity === 'Critical' ? 'bg-red-500/10' :
            incident.severity === 'High' ? 'bg-orange-500/10' :
            incident.severity === 'Medium' ? 'bg-yellow-500/10' :
            'bg-green-500/10'
          }`}>
            <AlertTriangle className={`h-4 w-4 ${
              incident.severity === 'Critical' ? 'text-red-500' :
              incident.severity === 'High' ? 'text-orange-500' :
              incident.severity === 'Medium' ? 'text-yellow-500' :
              'text-green-500'
            }`} />
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h4 className="font-medium">{incident.title}</h4>
              <Badge variant={
                incident.severity === 'Critical' ? 'destructive' :
                incident.severity === 'High' ? 'secondary' :
                'outline'
              }>
                {incident.severity}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-2">{incident.description}</p>
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Clock className="h-3 w-3" />
                <span>{incident.time}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="h-3 w-3" />
                <span>{incident.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <User className="h-3 w-3" />
                <span>{incident.touristId}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          {incident.status === 'New' && (
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          )}
          {incident.status === 'In Progress' && (
            <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
          )}
          {incident.status === 'Resolved' && (
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          )}
        </div>
      </div>
      
      <div className="flex space-x-2">
        {incident.severity === 'Critical' && (
          <>
            <Button size="sm" variant="destructive" onClick={() => toast({
              title: "Emergency Response Dispatched",
              description: "Emergency response team has been notified and is en route to the location.",
              duration: 4000,
            })}>
              <Shield className="h-4 w-4 mr-1" />
              Dispatch Emergency
            </Button>
            <Button size="sm" variant="outline" onClick={() => toast({
              title: "Direct Communication",
              description: "Opening direct communication channel with the tourist.",
              duration: 3000,
            })}>
              <Phone className="h-4 w-4 mr-1" />
              Call Tourist
            </Button>
          </>
        )}
        {incident.severity === 'High' && (
          <>
            <Button size="sm" variant="default" onClick={() => toast({
              title: "Response Team Notified",
              description: "Response team has been notified and will arrive shortly.",
              duration: 3000,
            })}>
              <Shield className="h-4 w-4 mr-1" />
              Send Response
            </Button>
            <Button size="sm" variant="outline" onClick={() => toast({
              title: "Tourist Messaging",
              description: "Sending safety message to the tourist.",
              duration: 3000,
            })}>
              <MessageSquare className="h-4 w-4 mr-1" />
              Message
            </Button>
          </>
        )}
        {incident.severity === 'Medium' && (
          <>
            <Button size="sm" variant="secondary" onClick={() => toast({
              title: "Monitoring Activated",
              description: "Incident is being monitored and will be addressed during next patrol.",
              duration: 3000,
            })}>
              <Eye className="h-4 w-4 mr-1" />
              Monitor
            </Button>
            <Button size="sm" variant="outline" onClick={() => toast({
              title: "Information Request",
              description: "Requesting additional information from the tourist.",
              duration: 3000,
            })}>
              <MessageSquare className="h-4 w-4 mr-1" />
              Request Info
            </Button>
          </>
        )}
        <Button size="sm" variant="ghost" onClick={() => toast({
          title: "Incident Details",
          description: "Viewing detailed incident information and history.",
          duration: 3000,
        })}>
          <Eye className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
};

const SeverityFilter = ({ activeFilter, onFilterChange }: any) => {
  const filters = [
    { key: 'all', label: 'All Incidents', count: 24, color: 'bg-gray-500' },
    { key: 'critical', label: 'Critical', count: 3, color: 'bg-red-500' },
    { key: 'high', label: 'High Priority', count: 7, color: 'bg-orange-500' },
    { key: 'medium', label: 'Medium Priority', count: 12, color: 'bg-yellow-500' },
    { key: 'low', label: 'Low Priority', count: 2, color: 'bg-green-500' },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => (
        <button
          key={filter.key}
          onClick={() => onFilterChange(filter.key)}
          className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeFilter === filter.key
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
          }`}
        >
          <div className={`w-2 h-2 rounded-full ${filter.color}`}></div>
          <span>{filter.label}</span>
          <Badge variant="outline" className="ml-1">
            {filter.count}
          </Badge>
        </button>
      ))}
    </div>
  );
};

export default function IncidentFeed() {
  const { toast } = useToast();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const incidents = [
    {
      id: 1,
      title: "Tourist Panic Button Activated",
      description: "Tourist TS-2024-8847 has activated panic button. Last known location: Red Fort Area, Delhi. Immediate response required.",
      severity: "Critical",
      status: "New",
      time: "2 minutes ago",
      location: "Red Fort Area, Delhi",
      touristId: "TS-2024-8847",
      reporter: "Sarah Johnson (USA)"
    },
    {
      id: 2,
      title: "Lost Tourist Group",
      description: "Group of 4 tourists reported lost near India Gate. They have been wandering for over 30 minutes and need assistance.",
      severity: "High",
      status: "In Progress",
      time: "15 minutes ago",
      location: "India Gate, New Delhi",
      touristId: "TS-2024-8846",
      reporter: "James Wilson (UK)"
    },
    {
      id: 3,
      title: "Pickpocketing Incident",
      description: "Tourist reported wallet stolen at Connaught Place. Suspect description available. Tourist is safe but distressed.",
      severity: "Medium",
      status: "New",
      time: "25 minutes ago",
      location: "Connaught Place",
      touristId: "TS-2024-8845",
      reporter: "Maria Garcia (Spain)"
    },
    {
      id: 4,
      title: "Medical Emergency",
      description: "Tourist experiencing chest pain and difficulty breathing. Requires immediate medical attention.",
      severity: "Critical",
      status: "In Progress",
      time: "8 minutes ago",
      location: "Lotus Temple Area",
      touristId: "TS-2024-8844",
      reporter: "Ahmed Hassan (UAE)"
    },
    {
      id: 5,
      title: "Transportation Issue",
      description: "Tourist unable to find transport back to hotel. Stuck at railway station for over an hour.",
      severity: "Low",
      status: "New",
      time: "45 minutes ago",
      location: "New Delhi Railway Station",
      touristId: "TS-2024-8843",
      reporter: "Emma Thompson (Australia)"
    },
    {
      id: 6,
      title: "Language Barrier Issue",
      description: "Tourist having difficulty communicating with locals. Needs translation assistance for directions.",
      severity: "Low",
      status: "Resolved",
      time: "1 hour ago",
      location: "Chandni Chowk",
      touristId: "TS-2024-8842",
      reporter: "Pierre Dubois (France)"
    }
  ];

  const filteredIncidents = incidents.filter(incident => {
    const matchesFilter = activeFilter === 'all' || incident.severity.toLowerCase() === activeFilter;
    const matchesSearch = searchQuery === '' || 
      incident.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      incident.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      incident.touristId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: incidents.length,
    critical: incidents.filter(i => i.severity === 'Critical').length,
    high: incidents.filter(i => i.severity === 'High').length,
    medium: incidents.filter(i => i.severity === 'Medium').length,
    low: incidents.filter(i => i.severity === 'Low').length,
    new: incidents.filter(i => i.status === 'New').length,
    inProgress: incidents.filter(i => i.status === 'In Progress').length,
    resolved: incidents.filter(i => i.status === 'Resolved').length,
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-foreground">Real-time Incident Feed</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Monitor live incidents with severity filters and real-time updates</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={() => toast({
            title: "Refresh Feed",
            description: "Incident feed has been refreshed with latest data.",
            duration: 2000,
          })}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-muted-foreground">Live Feed Active</span>
          </div>
        </div>
      </div>

      {/* Incident Statistics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-foreground">{stats.total}</div>
          <div className="text-xs text-muted-foreground">Total</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-red-500">{stats.critical}</div>
          <div className="text-xs text-muted-foreground">Critical</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-orange-500">{stats.high}</div>
          <div className="text-xs text-muted-foreground">High</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-yellow-500">{stats.medium}</div>
          <div className="text-xs text-muted-foreground">Medium</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-green-500">{stats.low}</div>
          <div className="text-xs text-muted-foreground">Low</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-blue-500">{stats.new}</div>
          <div className="text-xs text-muted-foreground">New</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-purple-500">{stats.inProgress}</div>
          <div className="text-xs text-muted-foreground">In Progress</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-emerald-500">{stats.resolved}</div>
          <div className="text-xs text-muted-foreground">Resolved</div>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search incidents by title, location, or tourist ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-md text-sm"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Filters:</span>
          </div>
        </div>
        
        <div className="mt-4">
          <SeverityFilter activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        </div>
      </Card>

      {/* Incident Feed */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">
            Live Incidents ({filteredIncidents.length})
          </h2>
          <div className="flex items-center space-x-2">
            <Bell className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Auto-refresh every 30s</span>
          </div>
        </div>
        
        <div className="space-y-4">
          {filteredIncidents.map((incident) => (
            <IncidentCard key={incident.id} incident={incident} />
          ))}
        </div>
        
        {filteredIncidents.length === 0 && (
          <Card className="p-8 text-center">
            <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-500" />
            <h3 className="text-lg font-semibold mb-2">No Incidents Found</h3>
            <p className="text-muted-foreground">
              {searchQuery ? 'No incidents match your search criteria.' : 'No incidents match the selected filter.'}
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
