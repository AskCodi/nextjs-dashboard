import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import {
  BarChart3,
  TrendingUp,
  Users,
  Activity,
  Globe,
  Smartphone,
  Monitor,
  Plus,
  Search,
  MoreVertical,
  Crown,
  Shield,
  UserPlus
} from "lucide-react";

const analyticsData = [
  {
    title: "Total Users",
    value: "24,532",
    change: "+12.5%",
    trend: "up",
    icon: Users
  },
  {
    title: "Active Sessions",
    value: "1,423",
    change: "+3.2%",
    trend: "up",
    icon: Activity
  },
  {
    title: "Page Views",
    value: "98,234",
    change: "+8.7%",
    trend: "up",
    icon: BarChart3
  },
  {
    title: "Conversion Rate",
    value: "4.2%",
    change: "+0.8%",
    trend: "up",
    icon: TrendingUp
  }
];

const trafficSources = [
  { source: "Direct", visitors: "12,456", percentage: 45 },
  { source: "Organic Search", visitors: "8,234", percentage: 32 },
  { source: "Social Media", visitors: "4,123", percentage: 15 },
  { source: "Referrals", visitors: "2,187", percentage: 8 }
];

const deviceStats = [
  { device: "Desktop", icon: Monitor, count: "14,532", percentage: 59 },
  { device: "Mobile", icon: Smartphone, count: "8,234", percentage: 34 },
  { device: "Tablet", icon: Globe, count: "1,766", percentage: 7 }
];

const teamMembers = [
  {
    id: 1,
    name: "Sarah Chen",
    email: "sarah.chen@company.com",
    role: "Admin",
    status: "Active",
    joinDate: "2023-01-15",
    lastActive: "2 hours ago",
    projects: 8
  },
  {
    id: 2,
    name: "Mike Johnson",
    email: "mike.johnson@company.com",
    role: "Developer",
    status: "Active",
    joinDate: "2023-03-20",
    lastActive: "30 minutes ago",
    projects: 12
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    email: "emily.r@company.com",
    role: "Designer",
    status: "Active",
    joinDate: "2023-05-10",
    lastActive: "1 hour ago",
    projects: 6
  },
  {
    id: 4,
    name: "David Kim",
    email: "david.kim@company.com",
    role: "Manager",
    status: "Away",
    joinDate: "2023-02-08",
    lastActive: "1 day ago",
    projects: 4
  },
  {
    id: 5,
    name: "Lisa Zhang",
    email: "lisa.zhang@company.com",
    role: "Developer",
    status: "Active",
    joinDate: "2023-07-12",
    lastActive: "15 minutes ago",
    projects: 9
  }
];

const getRoleIcon = (role) => {
  switch (role) {
    case "Admin":
      return <Crown className="h-4 w-4 text-yellow-500" />;
    case "Manager":
      return <Shield className="h-4 w-4 text-blue-500" />;
    default:
      return <Users className="h-4 w-4 text-gray-500" />;
  }
};

const getStatusColor = (status) => {
  switch (status) {
    case "Active":
      return "bg-green-100 text-green-800";
    case "Away":
      return "bg-yellow-100 text-yellow-800";
    case "Offline":
      return "bg-gray-100 text-gray-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export default function ApplicationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
        <div>
          <TypingAnimation 
            text="Applications & Analytics" 
            className="text-3xl font-bold tracking-tight"
            duration={120}
          />
          <p className="text-muted-foreground mt-2">
            Monitor your application performance and manage your team.
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <AnimatedGradientText>
            📊 Real-time Analytics
          </AnimatedGradientText>
        </div>
      </div>

      {/* Analytics Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {analyticsData.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{item.value}</div>
                <p className="text-xs text-muted-foreground flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
                  {item.change} from last month
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Analytics Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Traffic Sources */}
        <Card>
          <CardHeader>
            <CardTitle>Traffic Sources</CardTitle>
            <CardDescription>Where your users are coming from</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {trafficSources.map((source, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{source.source}</span>
                    <span className="text-sm text-muted-foreground">{source.visitors}</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${source.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Device Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>Device Usage</CardTitle>
            <CardDescription>User device preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {deviceStats.map((device, index) => {
              const Icon = device.icon;
              return (
                <div key={index} className="flex items-center space-x-4">
                  <Icon className="h-8 w-8 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">{device.device}</span>
                      <span className="text-sm text-muted-foreground">{device.count}</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${device.percentage}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-sm font-medium">{device.percentage}%</span>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Team Management */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>Team Management</span>
              </CardTitle>
              <CardDescription>
                Manage your team members and their permissions
              </CardDescription>
            </div>
            <ShimmerButton>
              <UserPlus className="mr-2 h-4 w-4" />
              Invite Member
            </ShimmerButton>
          </div>
        </CardHeader>
        <CardContent>
          {/* Search and Filters */}
          <div className="flex items-center space-x-2 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search team members..." className="pl-8" />
            </div>
            <Button variant="outline" size="sm">
              Filter by Role
            </Button>
            <Button variant="outline" size="sm">
              Export
            </Button>
          </div>

          {/* Team Members Table */}
          <div className="space-y-4">
            {teamMembers.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={`/avatars/${member.name.toLowerCase().replace(' ', '-')}.jpg`} />
                    <AvatarFallback>
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium leading-none">{member.name}</p>
                      {getRoleIcon(member.role)}
                    </div>
                    <p className="text-sm text-muted-foreground">{member.email}</p>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <span>Joined {member.joinDate}</span>
                      <span>•</span>
                      <span>{member.projects} projects</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-right space-y-1">
                    <Badge className={getStatusColor(member.status)}>
                      {member.status}
                    </Badge>
                    <p className="text-xs text-muted-foreground">
                      Last active: {member.lastActive}
                    </p>
                  </div>
                  
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Team Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t">
            <div className="text-center">
              <p className="text-2xl font-bold">{teamMembers.length}</p>
              <p className="text-sm text-muted-foreground">Total Members</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">
                {teamMembers.filter(m => m.status === 'Active').length}
              </p>
              <p className="text-sm text-muted-foreground">Active Now</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">
                {teamMembers.reduce((sum, m) => sum + m.projects, 0)}
              </p>
              <p className="text-sm text-muted-foreground">Total Projects</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
