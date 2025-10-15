"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import { 
  Share2,
  Users,
  DollarSign,
  TrendingUp,
  Award,
  Link,
  Copy,
  Mail,
  Gift,
  Calendar,
  Eye,
  Download,
  Filter,
  Search,
  Crown,
  Target,
  Percent
} from "lucide-react";

// Mock referral data
const referralStats = {
  totalReferrers: 247,
  activeReferrers: 89,
  totalReferrals: 1256,
  conversionRate: 12.4,
  totalCommissionPaid: 15680.50,
  pendingCommissions: 2340.25,
  averageOrderValue: 127.85,
  topPerformingMonth: "March 2024"
};

const topReferrers = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    totalReferrals: 45,
    conversions: 23,
    revenue: 2941.50,
    commission: 588.30,
    conversionRate: 51.1,
    joinDate: "2023-08-15",
    tier: "Gold"
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "michael@example.com",
    totalReferrals: 38,
    conversions: 18,
    revenue: 2295.75,
    commission: 459.15,
    conversionRate: 47.4,
    joinDate: "2023-09-22",
    tier: "Gold"
  },
  {
    id: 3,
    name: "Emily Davis",
    email: "emily@example.com",
    totalReferrals: 32,
    conversions: 12,
    revenue: 1534.20,
    commission: 306.84,
    conversionRate: 37.5,
    joinDate: "2023-11-08",
    tier: "Silver"
  },
  {
    id: 4,
    name: "David Wilson",
    email: "david@example.com",
    totalReferrals: 28,
    conversions: 15,
    revenue: 1920.60,
    commission: 384.12,
    conversionRate: 53.6,
    joinDate: "2023-10-12",
    tier: "Gold"
  },
  {
    id: 5,
    name: "Jessica Brown",
    email: "jessica@example.com",
    totalReferrals: 24,
    conversions: 8,
    revenue: 1024.40,
    commission: 204.88,
    conversionRate: 33.3,
    joinDate: "2024-01-05",
    tier: "Bronze"
  }
];

const recentActivity = [
  {
    id: 1,
    type: "referral",
    referrer: "Sarah Johnson",
    action: "New referral converted",
    amount: 159.99,
    commission: 31.99,
    date: "2024-03-10"
  },
  {
    id: 2,
    type: "signup",
    referrer: "Michael Chen",
    action: "New referral signed up",
    amount: null,
    commission: null,
    date: "2024-03-10"
  },
  {
    id: 3,
    type: "commission",
    referrer: "Emily Davis",
    action: "Commission payment processed",
    amount: 89.97,
    commission: 17.99,
    date: "2024-03-09"
  },
  {
    id: 4,
    type: "referral",
    referrer: "David Wilson",
    action: "New referral converted",
    amount: 329.97,
    commission: 65.99,
    date: "2024-03-09"
  },
  {
    id: 5,
    type: "milestone",
    referrer: "Sarah Johnson",
    action: "Reached Gold tier",
    amount: null,
    commission: null,
    date: "2024-03-08"
  }
];

const commissionTiers = [
  {
    name: "Bronze",
    minReferrals: 0,
    maxReferrals: 9,
    commissionRate: 15,
    color: "bg-amber-600",
    benefits: ["15% commission", "Basic analytics", "Email support"]
  },
  {
    name: "Silver",
    minReferrals: 10,
    maxReferrals: 24,
    commissionRate: 20,
    color: "bg-gray-500",
    benefits: ["20% commission", "Advanced analytics", "Priority support", "Monthly bonus"]
  },
  {
    name: "Gold",
    minReferrals: 25,
    maxReferrals: null,
    commissionRate: 25,
    color: "bg-yellow-500",
    benefits: ["25% commission", "Premium analytics", "Dedicated support", "Quarterly bonus", "Early access"]
  }
];

export default function ReferralsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTier, setSelectedTier] = useState("All");

  const getTierBadge = (tier) => {
    const tierConfig = {
      Bronze: { variant: "default", className: "bg-amber-600" },
      Silver: { variant: "secondary", className: "bg-gray-500" },
      Gold: { variant: "default", className: "bg-yellow-500" }
    };

    const config = tierConfig[tier] || tierConfig.Bronze;

    return (
      <Badge variant={config.variant} className={config.className}>
        {tier}
      </Badge>
    );
  };

  const getActivityIcon = (type) => {
    const icons = {
      referral: DollarSign,
      signup: Users,
      commission: Award,
      milestone: Crown
    };

    const Icon = icons[type] || Users;
    return <Icon className="h-4 w-4" />;
  };

  const filteredReferrers = topReferrers.filter(referrer => {
    const matchesSearch = referrer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         referrer.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTier = selectedTier === "All" || referrer.tier === selectedTier;
    
    return matchesSearch && matchesTier;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
        <div>
          <TypingAnimation 
            text="Referrals Dashboard" 
            className="text-3xl font-bold tracking-tight"
            duration={120}
          />
          <p className="text-muted-foreground mt-2">
            Track referral performance and manage commission payouts
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <AnimatedGradientText>
            🎯 {referralStats.totalReferrers} Referrers
          </AnimatedGradientText>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
          <ShimmerButton size="sm">
            <Gift className="mr-2 h-4 w-4" />
            Create Campaign
          </ShimmerButton>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Referrals</CardTitle>
            <Share2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{referralStats.totalReferrals.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +12.5% from last month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{referralStats.conversionRate}%</div>
            <p className="text-xs text-muted-foreground">
              +2.1% from last month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Commission</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${referralStats.totalCommissionPaid.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              All time payouts
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Referrers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{referralStats.activeReferrers}</div>
            <p className="text-xs text-muted-foreground">
              Out of {referralStats.totalReferrers} total
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Main Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Top Referrers */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Top Referrers</CardTitle>
                  <CardDescription>
                    Highest performing referrers by revenue generated
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Search referrers..." 
                      className="pl-8 w-64"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <select 
                    value={selectedTier}
                    onChange={(e) => setSelectedTier(e.target.value)}
                    className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="All">All Tiers</option>
                    <option value="Bronze">Bronze</option>
                    <option value="Silver">Silver</option>
                    <option value="Gold">Gold</option>
                  </select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Referrer</TableHead>
                    <TableHead>Tier</TableHead>
                    <TableHead>Referrals</TableHead>
                    <TableHead>Conv. Rate</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Commission</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredReferrers.map((referrer) => (
                    <TableRow key={referrer.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{referrer.name}</div>
                          <div className="text-sm text-muted-foreground">{referrer.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getTierBadge(referrer.tier)}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium">{referrer.totalReferrals}</div>
                          <div className="text-muted-foreground">{referrer.conversions} converted</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <div className="text-sm font-medium">{referrer.conversionRate}%</div>
                          <Progress value={referrer.conversionRate} className="w-12 h-2" />
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">${referrer.revenue.toFixed(2)}</TableCell>
                      <TableCell className="font-medium text-green-600">
                        ${referrer.commission.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button variant="outline" size="icon">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="icon">
                            <Mail className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Latest referral activities and milestone achievements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 bg-muted/30 rounded-lg">
                    <div className="p-2 bg-primary/10 rounded-full">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{activity.referrer}</div>
                      <div className="text-sm text-muted-foreground">{activity.action}</div>
                    </div>
                    <div className="text-right">
                      {activity.amount && (
                        <div className="font-medium">${activity.amount}</div>
                      )}
                      {activity.commission && (
                        <div className="text-sm text-green-600">+${activity.commission}</div>
                      )}
                      <div className="text-xs text-muted-foreground">{activity.date}</div>
                    </div>
                  </div>
                ))}
                
                <Button variant="outline" className="w-full">
                  View All Activity
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Commission Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-4 w-4" />
                <span>Commission Summary</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Paid</span>
                  <span className="font-semibold text-green-600">
                    ${referralStats.totalCommissionPaid.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Pending</span>
                  <span className="font-semibold text-orange-600">
                    ${referralStats.pendingCommissions.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Avg Order Value</span>
                  <span className="font-semibold">
                    ${referralStats.averageOrderValue.toFixed(2)}
                  </span>
                </div>
              </div>
              
              <Separator />
              
              <Button className="w-full">
                <DollarSign className="mr-2 h-4 w-4" />
                Process Payments
              </Button>
            </CardContent>
          </Card>

          {/* Commission Tiers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Crown className="h-4 w-4" />
                <span>Commission Tiers</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {commissionTiers.map((tier, index) => (
                <div key={index} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Badge className={tier.color}>
                        {tier.name}
                      </Badge>
                      <span className="text-sm font-medium">{tier.commissionRate}%</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {tier.minReferrals}{tier.maxReferrals ? `-${tier.maxReferrals}` : '+'} referrals
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {tier.benefits.join(" • ")}
                  </div>
                  {index < commissionTiers.length - 1 && <Separator />}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Referral Link Generator */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Link className="h-4 w-4" />
                <span>Generate Referral Link</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Campaign Name</label>
                <Input placeholder="Spring Sale 2024" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Bonus Commission</label>
                <div className="flex items-center space-x-2">
                  <Input placeholder="5" className="w-20" />
                  <span className="text-sm text-muted-foreground">% extra</span>
                </div>
              </div>
              
              <Button className="w-full">
                <Share2 className="mr-2 h-4 w-4" />
                Generate Link
              </Button>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">This Month</span>
                <span className="font-semibold">+23 referrals</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Best Performer</span>
                <span className="font-semibold">Sarah J.</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Top Category</span>
                <span className="font-semibold">Electronics</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Peak Month</span>
                <span className="font-semibold">{referralStats.topPerformingMonth}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
