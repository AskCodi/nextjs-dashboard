"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import Link from "next/link";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart
} from 'recharts';
import { 
  ArrowLeft,
  Users,
  TrendingUp,
  TrendingDown,
  Calendar,
  Download,
  Filter,
  RefreshCw,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  UserPlus,
  UserMinus,
  Clock,
  MapPin,
  Globe,
  Zap
} from "lucide-react";

// Mock analytics data
const userGrowthData = [
  { month: 'Jan 2024', totalUsers: 145, newUsers: 23, activeUsers: 120, churnedUsers: 5 },
  { month: 'Feb 2024', totalUsers: 167, newUsers: 28, activeUsers: 142, churnedUsers: 6 },
  { month: 'Mar 2024', totalUsers: 189, newUsers: 31, activeUsers: 165, churnedUsers: 9 },
  { month: 'Apr 2024', totalUsers: 215, newUsers: 35, activeUsers: 189, churnedUsers: 9 },
  { month: 'May 2024', totalUsers: 243, newUsers: 38, activeUsers: 210, churnedUsers: 10 },
  { month: 'Jun 2024', totalUsers: 276, newUsers: 42, activeUsers: 238, churnedUsers: 9 },
  { month: 'Jul 2024', totalUsers: 312, newUsers: 45, activeUsers: 267, churnedUsers: 9 },
  { month: 'Aug 2024', totalUsers: 341, newUsers: 39, activeUsers: 289, churnedUsers: 10 },
  { month: 'Sep 2024', totalUsers: 378, newUsers: 47, activeUsers: 321, churnedUsers: 10 },
  { month: 'Oct 2024', totalUsers: 416, newUsers: 52, activeUsers: 356, churnedUsers: 14 },
  { month: 'Nov 2024', totalUsers: 452, newUsers: 49, activeUsers: 387, churnedUsers: 13 },
  { month: 'Dec 2024', totalUsers: 487, newUsers: 48, activeUsers: 421, churnedUsers: 13 }
];

const roleDistribution = [
  { name: 'Admin', value: 12, count: 58, color: '#ef4444' },
  { name: 'Editor', value: 28, count: 136, color: '#3b82f6' },
  { name: 'Moderator', value: 15, count: 73, color: '#8b5cf6' },
  { name: 'User', value: 35, count: 170, color: '#6b7280' },
  { name: 'Viewer', value: 10, count: 50, color: '#eab308' }
];

const departmentActivity = [
  { department: 'Engineering', users: 89, activeUsers: 76, averageLogins: 12.4, satisfaction: 4.8 },
  { department: 'Marketing', users: 45, activeUsers: 38, averageLogins: 8.7, satisfaction: 4.5 },
  { department: 'Sales', users: 67, activeUsers: 59, averageLogins: 15.2, satisfaction: 4.7 },
  { department: 'Support', users: 34, activeUsers: 31, averageLogins: 18.9, satisfaction: 4.6 },
  { department: 'HR', users: 23, activeUsers: 20, averageLogins: 6.3, satisfaction: 4.4 },
  { department: 'Finance', users: 28, activeUsers: 25, averageLogins: 9.1, satisfaction: 4.3 },
  { department: 'Operations', users: 41, activeUsers: 35, averageLogins: 11.8, satisfaction: 4.5 }
];

const activityData = [
  { day: 'Monday', logins: 245, newUsers: 12, activeUsers: 234 },
  { day: 'Tuesday', logins: 289, newUsers: 8, activeUsers: 267 },
  { day: 'Wednesday', logins: 312, newUsers: 15, activeUsers: 289 },
  { day: 'Thursday', logins: 278, newUsers: 11, activeUsers: 256 },
  { day: 'Friday', logins: 198, newUsers: 6, activeUsers: 189 },
  { day: 'Saturday', logins: 134, newUsers: 4, activeUsers: 123 },
  { day: 'Sunday', logins: 98, newUsers: 3, activeUsers: 91 }
];

const retentionData = [
  { period: 'Day 1', retention: 100, cohortSize: 100 },
  { period: 'Day 7', retention: 85, cohortSize: 85 },
  { period: 'Day 14', retention: 72, cohortSize: 72 },
  { period: 'Day 30', retention: 58, cohortSize: 58 },
  { period: 'Day 60', retention: 45, cohortSize: 45 },
  { period: 'Day 90', retention: 38, cohortSize: 38 },
  { period: 'Day 180', retention: 32, cohortSize: 32 },
  { period: 'Day 365', retention: 28, cohortSize: 28 }
];

const geographicData = [
  { region: 'North America', users: 187, percentage: 38.4 },
  { region: 'Europe', users: 145, percentage: 29.8 },
  { region: 'Asia Pacific', users: 98, percentage: 20.1 },
  { region: 'Latin America', users: 34, percentage: 7.0 },
  { region: 'Middle East/Africa', users: 23, percentage: 4.7 }
];

const registrationSources = [
  { source: 'Direct Sign-up', value: 35, count: 170, color: '#3b82f6' },
  { source: 'Google OAuth', value: 28, count: 136, color: '#ef4444' },
  { source: 'Email Invitation', value: 18, count: 87, color: '#10b981' },
  { source: 'Social Media', value: 12, count: 58, color: '#8b5cf6' },
  { source: 'API Integration', value: 7, count: 34, color: '#f59e0b' }
];

export default function UserReportsPage() {
  const [dateRange, setDateRange] = useState("12m");
  const [selectedMetric, setSelectedMetric] = useState("growth");
  const [activeTab, setActiveTab] = useState("overview");

  const getMetricChange = (current, previous) => {
    const change = ((current - previous) / previous) * 100;
    return {
      value: Math.abs(change).toFixed(1),
      isPositive: change >= 0
    };
  };

  const currentMonth = userGrowthData[userGrowthData.length - 1];
  const previousMonth = userGrowthData[userGrowthData.length - 2];

  const totalUsersChange = getMetricChange(currentMonth.totalUsers, previousMonth.totalUsers);
  const newUsersChange = getMetricChange(currentMonth.newUsers, previousMonth.newUsers);
  const activeUsersChange = getMetricChange(currentMonth.activeUsers, previousMonth.activeUsers);
  const churnRate = ((currentMonth.churnedUsers / currentMonth.totalUsers) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link 
            href="/dashboard/users" 
            className="flex items-center text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Users
          </Link>
          <div>
            <TypingAnimation 
              text="User Analytics & Reports" 
              className="text-3xl font-bold tracking-tight"
              duration={120}
            />
            <p className="text-muted-foreground mt-1">
              Comprehensive insights into user behavior and trends
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <AnimatedGradientText>
            📊 Live Analytics
          </AnimatedGradientText>
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="12m">Last 12 months</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <ShimmerButton size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh Data
          </ShimmerButton>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentMonth.totalUsers.toLocaleString()}</div>
            <div className="flex items-center text-xs">
              {totalUsersChange.isPositive ? (
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
              ) : (
                <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
              )}
              <span className={totalUsersChange.isPositive ? "text-green-500" : "text-red-500"}>
                {totalUsersChange.value}%
              </span>
              <span className="text-muted-foreground ml-1">from last month</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Users</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentMonth.newUsers}</div>
            <div className="flex items-center text-xs">
              {newUsersChange.isPositive ? (
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
              ) : (
                <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
              )}
              <span className={newUsersChange.isPositive ? "text-green-500" : "text-red-500"}>
                {newUsersChange.value}%
              </span>
              <span className="text-muted-foreground ml-1">from last month</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentMonth.activeUsers}</div>
            <div className="flex items-center text-xs">
              {activeUsersChange.isPositive ? (
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
              ) : (
                <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
              )}
              <span className={activeUsersChange.isPositive ? "text-green-500" : "text-red-500"}>
                {activeUsersChange.value}%
              </span>
              <span className="text-muted-foreground ml-1">activity rate</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Churn Rate</CardTitle>
            <UserMinus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{churnRate}%</div>
            <p className="text-xs text-muted-foreground">
              {currentMonth.churnedUsers} users churned this month
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="demographics">Demographics</TabsTrigger>
          <TabsTrigger value="behavior">Behavior</TabsTrigger>
          <TabsTrigger value="retention">Retention</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* User Growth Chart */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5" />
                  <span>User Growth Over Time</span>
                </CardTitle>
                <CardDescription>
                  Track total users, new registrations, and active users
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={userGrowthData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Area 
                        type="monotone" 
                        dataKey="totalUsers" 
                        fill="#3b82f6" 
                        fillOpacity={0.3}
                        stroke="#3b82f6"
                        name="Total Users"
                      />
                      <Bar dataKey="newUsers" fill="#10b981" name="New Users" />
                      <Line 
                        type="monotone" 
                        dataKey="activeUsers" 
                        stroke="#ef4444" 
                        strokeWidth={2}
                        name="Active Users"
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Role Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <PieChartIcon className="h-5 w-5" />
                  <span>Role Distribution</span>
                </CardTitle>
                <CardDescription>
                  Breakdown of users by role
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={roleDistribution}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {roleDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {roleDistribution.map((role, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: role.color }}
                      />
                      <span className="text-sm">{role.name}: {role.count}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Daily Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5" />
                  <span>Weekly Activity Pattern</span>
                </CardTitle>
                <CardDescription>
                  User activity throughout the week
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={activityData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="logins" fill="#3b82f6" name="Total Logins" />
                      <Bar dataKey="activeUsers" fill="#10b981" name="Active Users" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Demographics Tab */}
        <TabsContent value="demographics" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Department Activity */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Department Analysis</CardTitle>
                <CardDescription>
                  User distribution and activity by department
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={departmentActivity}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="department" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="users" fill="#3b82f6" name="Total Users" />
                      <Bar dataKey="activeUsers" fill="#10b981" name="Active Users" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Geographic Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Globe className="h-5 w-5" />
                  <span>Geographic Distribution</span>
                </CardTitle>
                <CardDescription>
                  Users by region
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {geographicData.map((region, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium">{region.region}</span>
                        <span className="text-sm text-muted-foreground">{region.users} users</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${region.percentage}%` }}
                        />
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {region.percentage}%
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Registration Sources */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <UserPlus className="h-5 w-5" />
                  <span>Registration Sources</span>
                </CardTitle>
                <CardDescription>
                  How users are signing up
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={registrationSources}
                        cx="50%"
                        cy="50%"
                        outerRadius={60}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {registrationSources.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2 mt-4">
                  {registrationSources.map((source, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: source.color }}
                        />
                        <span className="text-sm">{source.source}</span>
                      </div>
                      <span className="text-sm font-medium">{source.count}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Behavior Tab */}
        <TabsContent value="behavior" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Department Engagement Metrics</CardTitle>
                <CardDescription>
                  Average login frequency and satisfaction by department
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {departmentActivity.map((dept, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{dept.department}</h4>
                        <Badge variant="outline">
                          {dept.users} users
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Active Rate:</span>
                          <div className="font-medium">
                            {Math.round((dept.activeUsers / dept.users) * 100)}%
                          </div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Avg Logins/Month:</span>
                          <div className="font-medium">{dept.averageLogins}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Satisfaction:</span>
                          <div className="font-medium">{dept.satisfaction}/5.0</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Retention Tab */}
        <TabsContent value="retention" className="space-y-6">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>User Retention Curve</span>
                </CardTitle>
                <CardDescription>
                  Percentage of users who return over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={retentionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="period" />
                      <YAxis />
                      <Tooltip />
                      <Area 
                        type="monotone" 
                        dataKey="retention" 
                        stroke="#3b82f6" 
                        fill="#3b82f6" 
                        fillOpacity={0.6}
                        name="Retention %"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">1-Day Retention</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">85%</div>
                  <p className="text-xs text-muted-foreground">
                    Users who return after 1 day
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">30-Day Retention</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">58%</div>
                  <p className="text-xs text-muted-foreground">
                    Users active after 1 month
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">1-Year Retention</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">28%</div>
                  <p className="text-xs text-muted-foreground">
                    Long-term active users
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
