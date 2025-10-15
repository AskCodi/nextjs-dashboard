"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TypingAnimation from "@/components/magicui/typing-animation";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import ShimmerButton from "@/components/magicui/shimmer-button";
import { 
  Lock,
  Shield,
  UserCheck,
  UserX,
  Activity,
  TrendingUp,
  TrendingDown,
  Users,
  Key,
  Smartphone,
  Mail,
  Globe,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Settings,
  BarChart3,
  Eye,
  UserPlus,
  LogIn
} from "lucide-react";

export default function AuthenticationPage() {
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: true,
    passwordExpiry: false,
    emailVerification: true,
    socialLogin: true,
    sessionTimeout: true,
    bruteForceProtection: true
  });

  // Mock data for authentication statistics
  const authStats = {
    totalUsers: 15432,
    activeUsers: 12876,
    newSignups: 234,
    failedLogins: 89,
    successRate: 94.2,
    twoFactorEnabled: 78.5
  };

  const recentActivity = [
    { type: 'success', user: 'john.doe@example.com', action: 'Sign In', time: '2 minutes ago', location: 'New York, US' },
    { type: 'failed', user: 'invalid@example.com', action: 'Failed Login', time: '5 minutes ago', location: 'Unknown' },
    { type: 'signup', user: 'alice.smith@example.com', action: 'Account Created', time: '12 minutes ago', location: 'London, UK' },
    { type: 'success', user: 'bob.wilson@example.com', action: '2FA Verified', time: '18 minutes ago', location: 'Toronto, CA' },
    { type: 'warning', user: 'test@example.com', action: 'Password Reset', time: '25 minutes ago', location: 'Sydney, AU' }
  ];

  const securityThreats = [
    { type: 'high', title: 'Brute Force Attack Detected', description: '15 failed login attempts from IP 192.168.1.100', time: '10 minutes ago' },
    { type: 'medium', title: 'Unusual Login Location', description: 'User logged in from new country: Brazil', time: '1 hour ago' },
    { type: 'low', title: 'Password Expiry Warning', description: '45 users have passwords expiring in 7 days', time: '3 hours ago' }
  ];

  const handleSettingChange = (setting, value) => {
    setSecuritySettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case 'failed': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'signup': return <UserPlus className="h-4 w-4 text-blue-600" />;
      case 'warning': return <Clock className="h-4 w-4 text-yellow-600" />;
      default: return <Activity className="h-4 w-4 text-gray-600" />;
    }
  };

  const getThreatBadge = (type) => {
    const variants = {
      high: 'destructive',
      medium: 'outline',
      low: 'secondary'
    };
    return <Badge variant={variants[type]} className="capitalize">{type}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <TypingAnimation 
            text="Authentication Overview" 
            className="text-3xl font-bold tracking-tight"
            duration={100}
          />
          <p className="text-muted-foreground mt-2">
            Monitor authentication metrics, security settings, and user activity.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Link href="/dashboard/authentication/signin">
            <Button variant="outline" size="sm">
              <LogIn className="h-4 w-4 mr-1" />
              Sign In Demo
            </Button>
          </Link>
          <Link href="/dashboard/authentication/signup">
            <ShimmerButton size="sm">
              <UserPlus className="h-4 w-4 mr-1" />
              Sign Up Demo
            </ShimmerButton>
          </Link>
        </div>
      </div>

      {/* Authentication Statistics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{authStats.totalUsers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{authStats.activeUsers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +8% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Signups</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{authStats.newSignups}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +23% from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Failed Logins</CardTitle>
            <UserX className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{authStats.failedLogins}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingDown className="inline h-3 w-3 mr-1" />
              -5% from yesterday
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="security">Security Settings</TabsTrigger>
          <TabsTrigger value="activity">Recent Activity</TabsTrigger>
          <TabsTrigger value="threats">Security Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Success Rate */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5" />
                  <span>Authentication Success Rate</span>
                </CardTitle>
                <CardDescription>
                  Overall login success percentage
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-3xl font-bold text-green-600">{authStats.successRate}%</div>
                <Progress value={authStats.successRate} className="h-3" />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Target: 95%</span>
                  <span>Current: {authStats.successRate}%</span>
                </div>
              </CardContent>
            </Card>

            {/* 2FA Adoption */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5" />
                  <span>Two-Factor Authentication</span>
                </CardTitle>
                <CardDescription>
                  Users with 2FA enabled
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-3xl font-bold text-blue-600">{authStats.twoFactorEnabled}%</div>
                <Progress value={authStats.twoFactorEnabled} className="h-3" />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Target: 80%</span>
                  <span>Current: {authStats.twoFactorEnabled}%</span>
                </div>
              </CardContent>
            </Card>

            {/* Authentication Methods */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Authentication Methods</CardTitle>
                <CardDescription>
                  Distribution of login methods used by users
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="flex items-center space-x-3 p-4 border rounded-lg">
                    <Mail className="h-8 w-8 text-blue-600" />
                    <div>
                      <p className="font-medium">Email/Password</p>
                      <p className="text-sm text-muted-foreground">67.2% of logins</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 border rounded-lg">
                    <Globe className="h-8 w-8 text-green-600" />
                    <div>
                      <p className="font-medium">Social Login</p>
                      <p className="text-sm text-muted-foreground">24.8% of logins</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 border rounded-lg">
                    <Smartphone className="h-8 w-8 text-purple-600" />
                    <div>
                      <p className="font-medium">Mobile Auth</p>
                      <p className="text-sm text-muted-foreground">8.0% of logins</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="h-5 w-5" />
                <span>Security Configuration</span>
              </CardTitle>
              <CardDescription>
                Configure authentication and security settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">Two-Factor Authentication</h4>
                    <p className="text-sm text-muted-foreground">
                      Require 2FA for all user accounts
                    </p>
                  </div>
                  <Switch
                    checked={securitySettings.twoFactorAuth}
                    onCheckedChange={(value) => handleSettingChange('twoFactorAuth', value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">Password Expiry</h4>
                    <p className="text-sm text-muted-foreground">
                      Force password changes every 90 days
                    </p>
                  </div>
                  <Switch
                    checked={securitySettings.passwordExpiry}
                    onCheckedChange={(value) => handleSettingChange('passwordExpiry', value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">Email Verification</h4>
                    <p className="text-sm text-muted-foreground">
                      Require email verification for new accounts
                    </p>
                  </div>
                  <Switch
                    checked={securitySettings.emailVerification}
                    onCheckedChange={(value) => handleSettingChange('emailVerification', value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">Social Login</h4>
                    <p className="text-sm text-muted-foreground">
                      Allow login with social providers
                    </p>
                  </div>
                  <Switch
                    checked={securitySettings.socialLogin}
                    onCheckedChange={(value) => handleSettingChange('socialLogin', value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">Session Timeout</h4>
                    <p className="text-sm text-muted-foreground">
                      Automatically log out inactive users
                    </p>
                  </div>
                  <Switch
                    checked={securitySettings.sessionTimeout}
                    onCheckedChange={(value) => handleSettingChange('sessionTimeout', value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">Brute Force Protection</h4>
                    <p className="text-sm text-muted-foreground">
                      Block IPs after failed login attempts
                    </p>
                  </div>
                  <Switch
                    checked={securitySettings.bruteForceProtection}
                    onCheckedChange={(value) => handleSettingChange('bruteForceProtection', value)}
                  />
                </div>
              </div>

              <div className="pt-4 border-t">
                <Button>Save Security Settings</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5" />
                <span>Recent Authentication Activity</span>
              </CardTitle>
              <CardDescription>
                Latest user authentication events
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 border rounded-lg">
                    {getActivityIcon(activity.type)}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{activity.user}</p>
                      <p className="text-sm text-muted-foreground">{activity.action}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm">{activity.time}</p>
                      <p className="text-xs text-muted-foreground">{activity.location}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-4">
                <Button variant="outline" className="w-full">
                  <Eye className="h-4 w-4 mr-2" />
                  View All Activity
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="threats" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <span>Security Alerts</span>
              </CardTitle>
              <CardDescription>
                Recent security threats and anomalies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {securityThreats.map((threat, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 border rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium">{threat.title}</h4>
                        {getThreatBadge(threat.type)}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{threat.description}</p>
                      <p className="text-xs text-muted-foreground">{threat.time}</p>
                    </div>
                    <Button size="sm" variant="outline">
                      Investigate
                    </Button>
                  </div>
                ))}
              </div>
              <div className="pt-4">
                <Button variant="outline" className="w-full">
                  <Shield className="h-4 w-4 mr-2" />
                  View Security Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Key className="h-5 w-5" />
            <span>Quick Actions</span>
          </CardTitle>
          <CardDescription>
            Common authentication management tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <Link href="/dashboard/authentication/signin">
              <Button variant="outline" className="w-full justify-start">
                <LogIn className="h-4 w-4 mr-2" />
                Test Sign In
              </Button>
            </Link>
            <Link href="/dashboard/authentication/signup">
              <Button variant="outline" className="w-full justify-start">
                <UserPlus className="h-4 w-4 mr-2" />
                Test Sign Up
              </Button>
            </Link>
            <Link href="/dashboard/authentication/verification">
              <Button variant="outline" className="w-full justify-start">
                <Shield className="h-4 w-4 mr-2" />
                Test Verification
              </Button>
            </Link>
            <Link href="/dashboard/authentication/forgot-password">
              <Button variant="outline" className="w-full justify-start">
                <Key className="h-4 w-4 mr-2" />
                Test Password Reset
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
