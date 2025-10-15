"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import { 
  UserCircle, 
  Settings, 
  MessageSquare, 
  Edit, 
  MapPin, 
  Calendar, 
  Mail, 
  Phone,
  Award,
  TrendingUp,
  Users,
  Heart,
  Star,
  Activity,
  Target,
  CheckCircle2,
  Globe,
  Github,
  Linkedin,
  Twitter
} from "lucide-react";

// Mock user data
const userProfile = {
  name: "Alexandra Johnson",
  username: "@alexjohnson",
  email: "alexandra.johnson@example.com",
  phone: "+1 (555) 123-4567",
  role: "Senior Product Designer",
  department: "Design Team",
  location: "San Francisco, CA",
  joinDate: "March 2023",
  avatar: "", // Empty for demo, will use initials
  bio: "Passionate product designer with 8+ years of experience creating user-centered digital experiences. I love solving complex problems through elegant design solutions and collaborating with cross-functional teams to build products that matter.",
  skills: ["UI/UX Design", "Figma", "Prototyping", "Design Systems", "User Research"],
  interests: ["Photography", "Travel", "Sustainability", "Mentoring"],
  socialLinks: {
    website: "https://alexjohnson.design",
    github: "https://github.com/alexjohnson",
    linkedin: "https://linkedin.com/in/alexjohnson",
    twitter: "https://twitter.com/alexjohnson"
  }
};

const stats = [
  {
    title: "Projects Completed",
    value: "47",
    change: "+12%",
    changeType: "positive",
    icon: CheckCircle2,
    color: "text-green-600"
  },
  {
    title: "Team Collaborations",
    value: "156",
    change: "+23%",
    changeType: "positive", 
    icon: Users,
    color: "text-blue-600"
  },
  {
    title: "Design Reviews",
    value: "89",
    change: "+8%",
    changeType: "positive",
    icon: Award,
    color: "text-purple-600"
  },
  {
    title: "Mentoring Hours",
    value: "124",
    change: "+45%",
    changeType: "positive",
    icon: Heart,
    color: "text-pink-600"
  }
];

const achievements = [
  {
    title: "Design Excellence Award",
    description: "Recognition for outstanding design contribution",
    date: "September 2024",
    icon: Award,
    color: "bg-yellow-100 text-yellow-800"
  },
  {
    title: "Team Player",
    description: "Most collaborative team member of Q3",
    date: "August 2024", 
    icon: Users,
    color: "bg-blue-100 text-blue-800"
  },
  {
    title: "Innovation Champion",
    description: "Led breakthrough design thinking workshop",
    date: "July 2024",
    icon: TrendingUp,
    color: "bg-green-100 text-green-800"
  }
];

const recentActivity = [
  {
    action: "Completed design review for Mobile App v2.0",
    time: "2 hours ago",
    type: "review"
  },
  {
    action: "Updated Design System documentation",
    time: "5 hours ago", 
    type: "documentation"
  },
  {
    action: "Mentored junior designer on user research methods",
    time: "1 day ago",
    type: "mentoring"
  },
  {
    action: "Presented quarterly design metrics to leadership",
    time: "2 days ago",
    type: "presentation"
  },
  {
    action: "Collaborated on cross-team accessibility audit",
    time: "3 days ago",
    type: "collaboration"
  }
];

const skillLevels = [
  { skill: "UI/UX Design", level: 95 },
  { skill: "Figma", level: 90 },
  { skill: "Prototyping", level: 85 },
  { skill: "User Research", level: 80 },
  { skill: "Design Systems", level: 92 }
];

export default function ProfileOverviewPage() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <TypingAnimation 
            text="Profile Overview" 
            className="text-3xl font-bold tracking-tight"
            duration={80}
          />
          <p className="text-muted-foreground mt-2">
            Your complete profile dashboard with stats, achievements, and activity.
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Link href="/dashboard/profile/settings">
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </Link>
          <Link href="/dashboard/profile/feed">
            <ShimmerButton>
              <MessageSquare className="h-4 w-4 mr-2" />
              News Feed
            </ShimmerButton>
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Info Card */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Avatar className="h-24 w-24 border-4 border-background shadow-lg">
                  <AvatarImage src={userProfile.avatar} />
                  <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
                    {userProfile.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
              </div>
              
              <CardTitle className="text-xl">{userProfile.name}</CardTitle>
              <CardDescription className="text-primary font-medium">
                {userProfile.username}
              </CardDescription>
              
              <Badge variant="outline" className="w-fit mx-auto mt-2">
                {userProfile.role}
              </Badge>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {userProfile.bio}
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{userProfile.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{userProfile.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{userProfile.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Joined {userProfile.joinDate}</span>
                </div>
              </div>
              
              <div className="pt-4">
                <h4 className="font-medium mb-3">Social Links</h4>
                <div className="flex justify-center space-x-3">
                  <Button variant="outline" size="icon">
                    <Globe className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Github className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Linkedin className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Twitter className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <Link href="/dashboard/profile/settings">
                <Button variant="outline" className="w-full">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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
                        <p className="text-xs font-medium text-muted-foreground">{stat.title}</p>
                        <div className="flex items-center mt-1">
                          <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                          <span className="text-xs text-green-600">{stat.change}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Skills & Achievements */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Skills */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5" />
                  <span>Skills & Expertise</span>
                </CardTitle>
                <CardDescription>Core competencies and skill levels</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {skillLevels.map((item) => (
                  <div key={item.skill} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{item.skill}</span>
                      <span className="text-muted-foreground">{item.level}%</span>
                    </div>
                    <Progress value={item.level} className="h-2" />
                  </div>
                ))}
                
                <div className="pt-4">
                  <h4 className="font-medium mb-3">Interests</h4>
                  <div className="flex flex-wrap gap-1">
                    {userProfile.interests.map((interest) => (
                      <Badge key={interest} variant="secondary" className="text-xs">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="h-5 w-5" />
                  <span>Recent Achievements</span>
                </CardTitle>
                <CardDescription>Recognition and milestones</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {achievements.map((achievement, index) => {
                  const IconComponent = achievement.icon;
                  return (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg border">
                      <div className={`p-2 rounded-lg ${achievement.color}`}>
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{achievement.title}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {achievement.description}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {achievement.date}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5" />
                <span>Recent Activity</span>
              </CardTitle>
              <CardDescription>Your latest actions and contributions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3 pb-4 last:pb-0 border-b last:border-0">
                    <div className="p-2 bg-muted rounded-full">
                      <Activity className="h-3 w-3" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">{activity.action}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 text-center">
                <Link href="/dashboard/profile/feed">
                  <Button variant="outline">
                    View All Activity
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
