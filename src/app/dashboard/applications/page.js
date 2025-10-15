import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import { Grid3X3, Columns3, Table, Calendar, ArrowRight, Zap, Users, BarChart3 } from "lucide-react";

const applications = [
  {
    title: "Kanban Board",
    description: "Drag-and-drop task management with customizable columns and priority levels.",
    href: "/dashboard/applications/kanban",
    icon: Columns3,
    status: "Live",
    features: ["Drag & Drop", "Task Management", "Team Collaboration", "Priority Levels"],
    color: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    badge: "Task Management"
  },
  {
    title: "Data Tables",
    description: "Advanced data tables with sorting, filtering, pagination, and export capabilities.",
    href: "/dashboard/applications/tables",
    icon: Table,
    status: "Live",
    features: ["Advanced Filtering", "Data Export", "Column Sorting", "Bulk Operations"],
    color: "bg-green-500/10 text-green-500 border-green-500/20",
    badge: "Data Management"
  },
  {
    title: "Calendar",
    description: "Full-featured calendar with event scheduling, recurring events, and team coordination.",
    href: "/dashboard/applications/calendar",
    icon: Calendar,
    status: "Live",
    features: ["Event Scheduling", "Recurring Events", "Team Calendar", "Time Zones"],
    color: "bg-purple-500/10 text-purple-500 border-purple-500/20",
    badge: "Scheduling"
  }
];

const stats = [
  {
    title: "Active Applications",
    value: "3",
    description: "Production ready apps",
    icon: Zap,
    color: "text-blue-600"
  },
  {
    title: "Team Members",
    value: "24",
    description: "Users across all apps",
    icon: Users,
    color: "text-green-600"
  },
  {
    title: "Monthly Usage",
    value: "15.2k",
    description: "Actions this month",
    icon: BarChart3,
    color: "text-purple-600"
  }
];

export default function ApplicationsPage() {
  return (
    <div className="space-y-8">
      <div>
        <TypingAnimation 
          text="Applications" 
          className="text-3xl font-bold tracking-tight"
          duration={80}
        />
        <p className="text-muted-foreground mt-2">
          Powerful applications to manage your workflow and boost productivity.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-6 md:grid-cols-3">
        {stats.map((stat) => {
          const IconComponent = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-muted rounded-lg">
                    <IconComponent className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Applications Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold">Available Applications</h2>
            <p className="text-sm text-muted-foreground">
              Choose from our collection of productivity applications
            </p>
          </div>
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            All Systems Operational
          </Badge>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {applications.map((app) => {
            const IconComponent = app.icon;
            return (
              <Card key={app.title} className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-xl ${app.color}`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      {app.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{app.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {app.description}
                  </CardDescription>
                  <Badge variant="secondary" className="w-fit text-xs">
                    {app.badge}
                  </Badge>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        Key Features
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {app.features.map((feature) => (
                          <Badge key={feature} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <Link href={app.href}>
                      <ShimmerButton className="w-full group">
                        <span className="flex items-center justify-center space-x-2">
                          <span>Open Application</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </ShimmerButton>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Quick Access Section */}
      <Card className="bg-gradient-to-r from-primary/5 via-background to-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Grid3X3 className="h-5 w-5" />
            <span>Quick Access</span>
          </CardTitle>
          <CardDescription>
            Jump to your most frequently used applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-3">
            {applications.map((app) => {
              const IconComponent = app.icon;
              return (
                <Link key={app.href} href={app.href}>
                  <Button variant="outline" className="w-full h-auto p-4 flex items-center space-x-3 hover:bg-accent/50 transition-colors">
                    <IconComponent className="h-5 w-5 text-muted-foreground" />
                    <div className="text-left flex-1">
                      <p className="font-medium text-sm">{app.title}</p>
                      <p className="text-xs text-muted-foreground">{app.badge}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
