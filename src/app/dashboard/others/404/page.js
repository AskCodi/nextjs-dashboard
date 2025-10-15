"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import TypingAnimation from "@/components/magicui/typing-animation";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import ShimmerButton from "@/components/magicui/shimmer-button";
import { 
  ArrowLeft,
  Search,
  Home,
  RefreshCw,
  AlertTriangle,
  Compass,
  FileQuestion,
  ArrowRight,
  Users,
  ShoppingCart,
  BarChart3,
  Settings,
  MessageSquare,
  HelpCircle,
  Mail,
  Phone,
  ExternalLink
} from "lucide-react";

export default function Error404Page() {
  const [searchQuery, setSearchQuery] = useState("");

  // Popular pages suggestions
  const popularPages = [
    {
      title: "Dashboard Home",
      description: "Return to your main dashboard",
      href: "/dashboard",
      icon: Home,
      category: "Main"
    },
    {
      title: "User Management",
      description: "Manage users and permissions",
      href: "/dashboard/users",
      icon: Users,
      category: "Management"
    },
    {
      title: "E-commerce",
      description: "View products, orders, and sales",
      href: "/dashboard/ecommerce",
      icon: ShoppingCart,
      category: "Commerce"
    },
    {
      title: "Analytics",
      description: "View reports and insights",
      href: "/dashboard/applications",
      icon: BarChart3,
      category: "Analytics"
    },
    {
      title: "Account Settings",
      description: "Manage your account preferences",
      href: "/dashboard/account/settings",
      icon: Settings,
      category: "Account"
    },
    {
      title: "Support Center",
      description: "Get help and documentation",
      href: "#",
      icon: HelpCircle,
      category: "Help"
    }
  ];

  const quickActions = [
    {
      title: "Go Back",
      description: "Return to the previous page",
      action: () => window.history.back(),
      icon: ArrowLeft,
      variant: "outline"
    },
    {
      title: "Refresh Page",
      description: "Try reloading this page",
      action: () => window.location.reload(),
      icon: RefreshCw,
      variant: "outline"
    },
    {
      title: "Contact Support",
      description: "Get help from our team",
      action: () => console.log("Contact support"),
      icon: Mail,
      variant: "default"
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log("Searching for:", searchQuery);
      // In a real app, this would navigate to search results
    }
  };

  const getRandomTip = () => {
    const tips = [
      "Try using the search bar to find what you're looking for",
      "Check the navigation menu for available pages",
      "Make sure you're logged in to access protected content",
      "Clear your browser cache and try again",
      "Contact support if you think this is an error"
    ];
    return tips[Math.floor(Math.random() * tips.length)];
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto space-y-8 text-center">
        {/* Header Section */}
        <div className="space-y-6">
          <div className="relative">
            {/* Large 404 with gradient */}
            <div className="text-[200px] font-black text-transparent bg-gradient-to-br from-primary via-primary/60 to-primary/30 bg-clip-text leading-none select-none">
              404
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <FileQuestion className="h-24 w-24 text-primary/20" />
            </div>
          </div>
          
          <div className="space-y-4">
            <TypingAnimation 
              text="Oops! Page Not Found" 
              className="text-4xl font-bold tracking-tight"
              duration={80}
            />
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The page you&apos;re looking for doesn&apos;t exist or has been moved to a new location. 
              Don&apos;t worry, we&apos;ll help you find what you need!
            </p>
          </div>

          {/* Search Bar */}
          <Card className="max-w-md mx-auto">
            <CardContent className="p-4">
              <form onSubmit={handleSearch} className="space-y-3">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search for pages, features, or help..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <ShimmerButton type="submit" className="w-full">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </ShimmerButton>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid gap-4 md:grid-cols-3 max-w-3xl mx-auto">
          {quickActions.map((action, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6" onClick={action.action}>
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <action.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{action.title}</h3>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Popular Pages */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Popular Pages</h2>
            <p className="text-muted-foreground">
              Here are some pages you might be looking for
            </p>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {popularPages.map((page, index) => (
              <Link key={index} href={page.href}>
                <Card className="hover:shadow-lg transition-all hover:scale-105 cursor-pointer h-full">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <page.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-sm">{page.title}</h3>
                          <ArrowRight className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <p className="text-xs text-muted-foreground">{page.description}</p>
                        <div className="mt-2">
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-muted text-muted-foreground">
                            {page.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Help Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-center space-x-2">
              <HelpCircle className="h-5 w-5" />
              <span>Still Need Help?</span>
            </CardTitle>
            <CardDescription>
              Our support team is here to assist you
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="text-center space-y-2">
                <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mx-auto">
                  <Mail className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold">Email Support</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Get help via email within 24 hours
                  </p>
                  <Button variant="outline" size="sm">
                    Send Email
                  </Button>
                </div>
              </div>
              
              <div className="text-center space-y-2">
                <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center mx-auto">
                  <MessageSquare className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold">Live Chat</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Chat with our support team instantly
                  </p>
                  <Button variant="outline" size="sm">
                    Start Chat
                  </Button>
                </div>
              </div>
              
              <div className="text-center space-y-2">
                <div className="h-12 w-12 rounded-full bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center mx-auto">
                  <ExternalLink className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold">Documentation</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Browse our comprehensive guides
                  </p>
                  <Button variant="outline" size="sm">
                    View Docs
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Helpful Tip */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
          <div className="flex items-start space-x-3">
            <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center flex-shrink-0">
              <Compass className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
                💡 Helpful Tip
              </h3>
              <p className="text-sm text-blue-700 dark:text-blue-200">
                {getRandomTip()}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Back to Others */}
        <div className="pt-8 border-t">
          <Link href="/dashboard/others">
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Others
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
