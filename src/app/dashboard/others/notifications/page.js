"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import { 
  ArrowLeft,
  Bell,
  Search,
  Filter,
  Settings,
  Check,
  X,
  Archive,
  Star,
  Clock,
  User,
  ShoppingCart,
  AlertCircle,
  CheckCircle2,
  Info,
  Zap,
  Mail,
  MessageSquare,
  Heart,
  TrendingUp,
  Gift,
  Calendar
} from "lucide-react";

export default function NotificationsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    marketingEmails: true,
    securityAlerts: true,
    productUpdates: false
  });

  // Mock notification data
  const notifications = [
    {
      id: 1,
      type: "success",
      title: "Payment Successfully Processed",
      description: "Your subscription payment of $29.99 has been processed successfully.",
      time: "2 minutes ago",
      read: false,
      category: "billing",
      avatar: null,
      icon: CheckCircle2,
      color: "text-green-600"
    },
    {
      id: 2,
      type: "info",
      title: "New Message from Sarah Wilson",
      description: "Hi there! I wanted to discuss the project requirements with you.",
      time: "15 minutes ago",
      read: false,
      category: "messages",
      avatar: "/avatars/sarah.jpg",
      icon: MessageSquare,
      color: "text-blue-600"
    },
    {
      id: 3,
      type: "warning",
      title: "Security Alert: New Login Detected",
      description: "A new login was detected from Chrome on Windows in New York, US.",
      time: "1 hour ago",
      read: true,
      category: "security",
      avatar: null,
      icon: AlertCircle,
      color: "text-yellow-600"
    },
    {
      id: 4,
      type: "info",
      title: "Product Update Available",
      description: "Version 2.1.0 is now available with new features and bug fixes.",
      time: "3 hours ago",
      read: true,
      category: "updates",
      avatar: null,
      icon: Zap,
      color: "text-purple-600"
    },
    {
      id: 5,
      type: "success",
      title: "New Order #ORD-12345",
      description: "John Doe placed a new order worth $149.99 for 3 items.",
      time: "5 hours ago",
      read: true,
      category: "orders",
      avatar: null,
      icon: ShoppingCart,
      color: "text-green-600"
    },
    {
      id: 6,
      type: "info",
      title: "Weekly Report Ready",
      description: "Your weekly analytics report is ready for review.",
      time: "1 day ago",
      read: true,
      category: "reports",
      avatar: null,
      icon: TrendingUp,
      color: "text-blue-600"
    },
    {
      id: 7,
      type: "celebration",
      title: "Congratulations! 🎉",
      description: "You've reached 1,000 subscribers! Here's a special discount code.",
      time: "2 days ago",
      read: true,
      category: "achievements",
      avatar: null,
      icon: Gift,
      color: "text-pink-600"
    },
    {
      id: 8,
      type: "reminder",
      title: "Meeting Reminder",
      description: "Team standup meeting in 30 minutes in Conference Room A.",
      time: "3 days ago",
      read: true,
      category: "calendar",
      avatar: null,
      icon: Calendar,
      color: "text-orange-600"
    }
  ];

  const getFilteredNotifications = () => {
    let filtered = notifications;
    
    if (selectedFilter === "unread") {
      filtered = filtered.filter(n => !n.read);
    } else if (selectedFilter === "read") {
      filtered = filtered.filter(n => n.read);
    } else if (selectedFilter !== "all") {
      filtered = filtered.filter(n => n.category === selectedFilter);
    }

    if (searchQuery) {
      filtered = filtered.filter(n => 
        n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const markAsRead = (id) => {
    // In a real app, this would update the backend
    console.log(`Marking notification ${id} as read`);
  };

  const markAllAsRead = () => {
    console.log("Marking all notifications as read");
  };

  const archiveNotification = (id) => {
    console.log(`Archiving notification ${id}`);
  };

  const getNotificationIcon = (notification) => {
    const Icon = notification.icon;
    return <Icon className={`h-5 w-5 ${notification.color}`} />;
  };

  const getTypeBadge = (type) => {
    const variants = {
      success: "default",
      warning: "destructive", 
      info: "secondary",
      celebration: "outline",
      reminder: "outline"
    };
    return <Badge variant={variants[type] || "secondary"} className="capitalize">{type}</Badge>;
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const filteredNotifications = getFilteredNotifications();

  const handleSettingChange = (setting, value) => {
    setNotificationSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/dashboard/others">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <TypingAnimation 
              text="Notifications" 
              className="text-3xl font-bold tracking-tight"
              duration={100}
            />
            <p className="text-muted-foreground mt-2">
              Stay updated with your latest notifications and alerts.
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={markAllAsRead}>
            <Check className="h-4 w-4 mr-2" />
            Mark All Read
          </Button>
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Notification Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Bell className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{notifications.length}</p>
                <p className="text-sm text-muted-foreground">Total</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Mail className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{unreadCount}</p>
                <p className="text-sm text-muted-foreground">Unread</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Archive className="h-5 w-5 text-orange-600" />
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-sm text-muted-foreground">Archived</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Star className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="text-2xl font-bold">3</p>
                <p className="text-sm text-muted-foreground">Starred</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="notifications" className="space-y-4">
        <TabsList>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="notifications" className="space-y-4">
          {/* Search and Filter */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search notifications..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    variant={selectedFilter === "all" ? "default" : "outline"}
                    onClick={() => setSelectedFilter("all")}
                  >
                    All
                  </Button>
                  <Button
                    variant={selectedFilter === "unread" ? "default" : "outline"}
                    onClick={() => setSelectedFilter("unread")}
                  >
                    Unread ({unreadCount})
                  </Button>
                  <Button
                    variant={selectedFilter === "read" ? "default" : "outline"}
                    onClick={() => setSelectedFilter("read")}
                  >
                    Read
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notifications List */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Notifications</CardTitle>
              <CardDescription>
                {filteredNotifications.length} notifications found
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredNotifications.length === 0 ? (
                  <div className="text-center py-12">
                    <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-lg font-semibold">No notifications found</p>
                    <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
                  </div>
                ) : (
                  filteredNotifications.map((notification) => (
                    <div 
                      key={notification.id}
                      className={`flex items-start space-x-4 p-4 border rounded-lg transition-colors ${
                        !notification.read ? 'bg-muted/30 border-primary/20' : 'hover:bg-muted/50'
                      }`}
                    >
                      <div className="flex-shrink-0">
                        {notification.avatar ? (
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={notification.avatar} />
                            <AvatarFallback>
                              {notification.title.split(' ')[0]?.[0]}
                            </AvatarFallback>
                          </Avatar>
                        ) : (
                          <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                            {getNotificationIcon(notification)}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className={`font-semibold ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                            {notification.title}
                          </h4>
                          <div className="flex items-center space-x-2 ml-4">
                            {getTypeBadge(notification.type)}
                            {!notification.read && (
                              <div className="h-2 w-2 bg-primary rounded-full"></div>
                            )}
                          </div>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-2">
                          {notification.description}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Clock className="h-3 w-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{notification.time}</span>
                          </div>
                          
                          <div className="flex items-center space-x-1">
                            {!notification.read && (
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => markAsRead(notification.id)}
                              >
                                <Check className="h-3 w-3" />
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => archiveNotification(notification.id)}
                            >
                              <Archive className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
              
              {filteredNotifications.length > 0 && (
                <div className="mt-6 text-center">
                  <Button variant="outline">
                    Load More Notifications
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Configure how and when you want to receive notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">Email Notifications</h4>
                    <p className="text-sm text-muted-foreground">
                      Receive notifications via email
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.emailNotifications}
                    onCheckedChange={(value) => handleSettingChange('emailNotifications', value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">Push Notifications</h4>
                    <p className="text-sm text-muted-foreground">
                      Receive browser push notifications
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.pushNotifications}
                    onCheckedChange={(value) => handleSettingChange('pushNotifications', value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">SMS Notifications</h4>
                    <p className="text-sm text-muted-foreground">
                      Receive critical alerts via SMS
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.smsNotifications}
                    onCheckedChange={(value) => handleSettingChange('smsNotifications', value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">Marketing Emails</h4>
                    <p className="text-sm text-muted-foreground">
                      Receive promotional content and updates
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.marketingEmails}
                    onCheckedChange={(value) => handleSettingChange('marketingEmails', value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">Security Alerts</h4>
                    <p className="text-sm text-muted-foreground">
                      Important security and login alerts
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.securityAlerts}
                    onCheckedChange={(value) => handleSettingChange('securityAlerts', value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">Product Updates</h4>
                    <p className="text-sm text-muted-foreground">
                      New features and product announcements
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.productUpdates}
                    onCheckedChange={(value) => handleSettingChange('productUpdates', value)}
                  />
                </div>
              </div>

              <div className="pt-4 border-t">
                <ShimmerButton>
                  Save Notification Settings
                </ShimmerButton>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
