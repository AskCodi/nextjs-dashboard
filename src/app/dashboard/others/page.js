"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import TypingAnimation from "@/components/magicui/typing-animation";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import ShimmerButton from "@/components/magicui/shimmer-button";
import { 
  MoreHorizontal,
  Bell,
  CreditCard,
  AlertTriangle,
  MessageSquare,
  ArrowRight,
  Star,
  Users,
  TrendingUp,
  Shield
} from "lucide-react";

export default function OthersPage() {
  // Mock statistics for the overview
  const stats = [
    {
      title: "Active Notifications",
      value: "8",
      description: "2 unread messages",
      icon: Bell,
      color: "text-blue-600"
    },
    {
      title: "Current Plan",
      value: "Pro",
      description: "29 days remaining",
      icon: CreditCard,
      color: "text-green-600"
    },
    {
      title: "System Status",
      value: "Online",
      description: "All services operational",
      icon: Shield,
      color: "text-emerald-600"
    },
    {
      title: "Team Messages",
      value: "5",
      description: "3 conversations active",
      icon: MessageSquare,
      color: "text-purple-600"
    }
  ];

  const features = [
    {
      title: "Notifications",
      description: "Manage your notifications, alerts, and preferences. Stay updated with real-time activity.",
      icon: Bell,
      href: "/dashboard/others/notifications",
      badge: "8 Unread",
      badgeVariant: "destructive",
      features: [
        "Real-time notifications",
        "Smart filtering",
        "Custom preferences",
        "Email & push sync"
      ]
    },
    {
      title: "Pricing Plans",
      description: "View subscription plans, compare features, and manage your billing. Find the perfect plan for your needs.",
      icon: CreditCard,
      href: "/dashboard/others/pricing",
      badge: "Pro Plan",
      badgeVariant: "default",
      features: [
        "Flexible pricing tiers",
        "Feature comparison",
        "Annual discounts",
        "Enterprise options"
      ]
    },
    {
      title: "404 Error Demo",
      description: "Showcase of our beautiful error page design with helpful navigation and recovery options.",
      icon: AlertTriangle,
      href: "/dashboard/others/404",
      badge: "Demo",
      badgeVariant: "secondary",
      features: [
        "User-friendly design",
        "Helpful suggestions",
        "Quick navigation",
        "Search functionality"
      ]
    },
    {
      title: "Messages & Chat",
      description: "Real-time messaging interface with team chat, file sharing, and collaboration features.",
      icon: MessageSquare,
      href: "/dashboard/others/messages",
      badge: "5 Active",
      badgeVariant: "outline",
      features: [
        "Real-time messaging",
        "Group conversations",
        "File attachments",
        "Online status"
      ]
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <TypingAnimation 
          text="Others Overview" 
          className="text-3xl font-bold tracking-tight"
          duration={100}
        />
        <p className="text-muted-foreground mt-2">
          Explore additional features including notifications, pricing, error pages, and messaging.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Feature Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {features.map((feature, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <Badge variant={feature.badgeVariant} className="mt-1">
                      {feature.badge}
                    </Badge>
                  </div>
                </div>
              </div>
              <CardDescription className="mt-4">
                {feature.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {feature.features.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-center space-x-2">
                    <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="pt-4">
                <Link href={feature.href}>
                  <ShimmerButton className="w-full">
                    Explore {feature.title}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </ShimmerButton>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Featured Section */}
      <Card className="bg-gradient-to-br from-primary/5 to-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Star className="h-5 w-5 text-yellow-500" />
            <span>Featured: Complete Dashboard Suite</span>
          </CardTitle>
          <CardDescription>
            Explore all the features we&apos;ve built for you
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center space-y-2">
              <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mx-auto">
                <Bell className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold">Smart Notifications</h3>
                <p className="text-sm text-muted-foreground">
                  Never miss important updates
                </p>
              </div>
            </div>
            
            <div className="text-center space-y-2">
              <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center mx-auto">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold">Flexible Pricing</h3>
                <p className="text-sm text-muted-foreground">
                  Plans that grow with you
                </p>
              </div>
            </div>
            
            <div className="text-center space-y-2">
              <div className="h-12 w-12 rounded-full bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center mx-auto">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold">Team Collaboration</h3>
                <p className="text-sm text-muted-foreground">
                  Work better together
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Commonly used features and shortcuts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <Link href="/dashboard/others/notifications">
              <Button variant="outline" className="w-full justify-start">
                <Bell className="h-4 w-4 mr-2" />
                View Notifications
              </Button>
            </Link>
            <Link href="/dashboard/others/pricing">
              <Button variant="outline" className="w-full justify-start">
                <CreditCard className="h-4 w-4 mr-2" />
                Manage Subscription
              </Button>
            </Link>
            <Link href="/dashboard/others/messages">
              <Button variant="outline" className="w-full justify-start">
                <MessageSquare className="h-4 w-4 mr-2" />
                Open Messages
              </Button>
            </Link>
            <Link href="/dashboard/others/404">
              <Button variant="outline" className="w-full justify-start">
                <AlertTriangle className="h-4 w-4 mr-2" />
                View 404 Demo
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
