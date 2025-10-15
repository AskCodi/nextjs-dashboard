"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import Link from "next/link";
import { 
  Users, 
  Search, 
  Plus, 
  Filter, 
  Download, 
  MoreHorizontal,
  Edit,
  Trash2,
  Mail,
  Shield,
  Clock,
  MapPin,
  Phone,
  Calendar,
  Eye,
  UserCheck,
  UserX,
  Settings,
  BarChart3
} from "lucide-react";

// Enhanced mock users data
const users = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "admin",
    status: "active",
    avatar: "/avatars/alice.jpg",
    joinDate: "2023-01-15",
    lastActive: "2 hours ago",
    department: "engineering",
    location: "New York, NY",
    phone: "+1 (555) 123-4567",
    loginCount: 245,
    lastLogin: "2024-03-10 14:30"
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    role: "editor",
    status: "active",
    avatar: "/avatars/bob.jpg",
    joinDate: "2023-02-20",
    lastActive: "1 day ago",
    department: "marketing",
    location: "Los Angeles, CA",
    phone: "+1 (555) 987-6543",
    loginCount: 128,
    lastLogin: "2024-03-09 09:15"
  },
  {
    id: 3,
    name: "Carol Williams",
    email: "carol@example.com",
    role: "viewer",
    status: "inactive",
    avatar: "/avatars/carol.jpg",
    joinDate: "2023-03-10",
    lastActive: "1 week ago",
    department: "sales",
    location: "Chicago, IL",
    phone: "+1 (555) 456-7890",
    loginCount: 67,
    lastLogin: "2024-03-03 16:45"
  },
  {
    id: 4,
    name: "David Brown",
    email: "david@example.com",
    role: "editor",
    status: "active",
    avatar: "/avatars/david.jpg",
    joinDate: "2023-04-05",
    lastActive: "3 hours ago",
    department: "support",
    location: "Austin, TX",
    phone: "+1 (555) 234-5678",
    loginCount: 189,
    lastLogin: "2024-03-10 11:20"
  },
  {
    id: 5,
    name: "Emma Davis",
    email: "emma@example.com",
    role: "admin",
    status: "active",
    avatar: "/avatars/emma.jpg",
    joinDate: "2023-05-12",
    lastActive: "Just now",
    department: "hr",
    location: "Seattle, WA",
    phone: "+1 (555) 345-6789",
    loginCount: 312,
    lastLogin: "2024-03-10 15:45"
  },
  {
    id: 6,
    name: "Frank Wilson",
    email: "frank@example.com",
    role: "moderator",
    status: "pending",
    avatar: "/avatars/frank.jpg",
    joinDate: "2024-01-08",
    lastActive: "Never",
    department: "operations",
    location: "Denver, CO",
    phone: "+1 (555) 567-8901",
    loginCount: 0,
    lastLogin: "Never"
  },
  {
    id: 7,
    name: "Grace Lee",
    email: "grace@example.com",
    role: "user",
    status: "suspended",
    avatar: "/avatars/grace.jpg",
    joinDate: "2023-09-22",
    lastActive: "2 weeks ago",
    department: "finance",
    location: "Miami, FL",
    phone: "+1 (555) 678-9012",
    loginCount: 45,
    lastLogin: "2024-02-25 13:10"
  },
  {
    id: 8,
    name: "Henry Miller",
    email: "henry@example.com",
    role: "editor",
    status: "active",
    avatar: "/avatars/henry.jpg",
    joinDate: "2023-11-30",
    lastActive: "5 minutes ago",
    department: "engineering",
    location: "Boston, MA",
    phone: "+1 (555) 789-0123",
    loginCount: 156,
    lastLogin: "2024-03-10 15:50"
  }
];

const departments = ["All", "Engineering", "Marketing", "Sales", "Support", "HR", "Finance", "Operations"];
const roles = ["All", "Admin", "Editor", "Moderator", "User", "Viewer"];
const statuses = ["All", "Active", "Inactive", "Pending", "Suspended"];

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [selectedRole, setSelectedRole] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [viewMode, setViewMode] = useState("table"); // table or cards
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [selectedUser, setSelectedUser] = useState(null);
  const [isUserDialogOpen, setIsUserDialogOpen] = useState(false);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDepartment = selectedDepartment === "All" || 
                            user.department.toLowerCase() === selectedDepartment.toLowerCase();
    const matchesRole = selectedRole === "All" || 
                       user.role.toLowerCase() === selectedRole.toLowerCase();
    const matchesStatus = selectedStatus === "All" || 
                         user.status.toLowerCase() === selectedStatus.toLowerCase();
    
    return matchesSearch && matchesDepartment && matchesRole && matchesStatus;
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    const aValue = a[sortBy];
    const bValue = b[sortBy];
    
    if (sortOrder === "asc") {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
  });

  const getStatusColor = (status) => {
    const colors = {
      active: "bg-green-100 text-green-800",
      inactive: "bg-gray-100 text-gray-800",
      pending: "bg-yellow-100 text-yellow-800",
      suspended: "bg-red-100 text-red-800"
    };
    return colors[status] || colors.inactive;
  };

  const getRoleColor = (role) => {
    const colors = {
      admin: "bg-red-100 text-red-800",
      editor: "bg-blue-100 text-blue-800",
      moderator: "bg-purple-100 text-purple-800",
      user: "bg-gray-100 text-gray-800",
      viewer: "bg-yellow-100 text-yellow-800"
    };
    return colors[role] || colors.user;
  };

  const handleUserSelect = (userId) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    if (selectedUsers.length === sortedUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(sortedUsers.map(u => u.id));
    }
  };

  const handleBulkAction = (action) => {
    console.log(`Bulk action: ${action} on users:`, selectedUsers);
    alert(`${action} action performed on ${selectedUsers.length} users`);
    setSelectedUsers([]);
  };

  const handleUserClick = (user) => {
    setSelectedUser(user);
    setIsUserDialogOpen(true);
  };

  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === "active").length;
  const pendingUsers = users.filter(u => u.status === "pending").length;
  const thisMonthUsers = users.filter(u => {
    const joinDate = new Date(u.joinDate);
    const now = new Date();
    return joinDate.getMonth() === now.getMonth() && joinDate.getFullYear() === now.getFullYear();
  }).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
        <div>
          <TypingAnimation 
            text="User Management" 
            className="text-3xl font-bold tracking-tight"
            duration={120}
          />
          <p className="text-muted-foreground mt-2">
            Manage and monitor all users in your application
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <AnimatedGradientText>
            👥 {totalUsers} Users
          </AnimatedGradientText>
          <Button variant="outline" asChild>
            <Link href="/dashboard/users/reports">
              <BarChart3 className="mr-2 h-4 w-4" />
              Reports
            </Link>
          </Button>
          <ShimmerButton asChild>
            <Link href="/dashboard/users/new">
              <Plus className="mr-2 h-4 w-4" />
              Add User
            </Link>
          </ShimmerButton>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers}</div>
            <p className="text-xs text-muted-foreground">+{thisMonthUsers} this month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeUsers}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((activeUsers / totalUsers) * 100)}% active rate
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Users</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingUsers}</div>
            <p className="text-xs text-muted-foreground">Awaiting verification</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Admins</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {users.filter(u => u.role === "admin").length}
            </div>
            <p className="text-xs text-muted-foreground">Administrator accounts</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col space-y-4 md:flex-row md:items-center md:space-y-0 md:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search users by name, email, or department..." 
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedRole} onValueChange={setSelectedRole}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map(role => (
                    <SelectItem key={role} value={role}>{role}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map(status => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </div>

          {selectedUsers.length > 0 && (
            <div className="flex items-center justify-between mt-4 p-3 bg-muted rounded-lg">
              <span className="text-sm font-medium">
                {selectedUsers.length} user{selectedUsers.length !== 1 ? 's' : ''} selected
              </span>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={() => handleBulkAction('activate')}>
                  <UserCheck className="mr-2 h-3 w-3" />
                  Activate
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleBulkAction('deactivate')}>
                  <UserX className="mr-2 h-3 w-3" />
                  Deactivate
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleBulkAction('email')}>
                  <Mail className="mr-2 h-3 w-3" />
                  Send Email
                </Button>
                <Button variant="destructive" size="sm" onClick={() => handleBulkAction('delete')}>
                  <Trash2 className="mr-2 h-3 w-3" />
                  Delete
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Users ({sortedUsers.length})</CardTitle>
              <CardDescription>
                Click on any user to view detailed information
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="role">Role</SelectItem>
                  <SelectItem value="joinDate">Join Date</SelectItem>
                  <SelectItem value="lastActive">Last Active</SelectItem>
                </SelectContent>
              </Select>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
              >
                {sortOrder === "asc" ? "↑" : "↓"}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">
                  <Checkbox
                    checked={selectedUsers.length === sortedUsers.length && sortedUsers.length > 0}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead>Join Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedUsers.map((user) => (
                <TableRow 
                  key={user.id} 
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => handleUserClick(user)}
                >
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selectedUsers.includes(user.id)}
                      onCheckedChange={() => handleUserSelect(user.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-muted-foreground">{user.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getRoleColor(user.role)}>
                      {user.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="capitalize">{user.department}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(user.status)}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{user.lastActive}</TableCell>
                  <TableCell>{user.joinDate}</TableCell>
                  <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end space-x-2">
                      <Button variant="outline" size="icon" onClick={() => handleUserClick(user)}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="icon">
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="icon">
                        <MoreHorizontal className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {sortedUsers.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16">
              <Users className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No users found</h3>
              <p className="text-muted-foreground text-center mb-6">
                {searchQuery || selectedDepartment !== "All" || selectedRole !== "All" || selectedStatus !== "All" 
                  ? "Try adjusting your search criteria or filters"
                  : "Get started by adding your first user"
                }
              </p>
              {searchQuery === "" && selectedDepartment === "All" && selectedRole === "All" && selectedStatus === "All" && (
                <ShimmerButton asChild>
                  <Link href="/dashboard/users/new">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Your First User
                  </Link>
                </ShimmerButton>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* User Details Dialog */}
      <Dialog open={isUserDialogOpen} onOpenChange={setIsUserDialogOpen}>
        <DialogContent className="max-w-2xl">
          {selectedUser && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center space-x-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={selectedUser.avatar} />
                    <AvatarFallback>
                      {selectedUser.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span>{selectedUser.name}</span>
                      <Badge className={getRoleColor(selectedUser.role)}>
                        {selectedUser.role}
                      </Badge>
                      <Badge className={getStatusColor(selectedUser.status)}>
                        {selectedUser.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{selectedUser.email}</p>
                  </div>
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6">
                {/* Contact Information */}
                <div>
                  <h4 className="font-semibold mb-3">Contact Information</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedUser.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedUser.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedUser.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Settings className="h-4 w-4 text-muted-foreground" />
                      <span className="capitalize">{selectedUser.department}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Activity Information */}
                <div>
                  <h4 className="font-semibold mb-3">Activity Information</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <span className="text-muted-foreground">Joined:</span>
                        <span className="ml-2">{selectedUser.joinDate}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <span className="text-muted-foreground">Last Active:</span>
                        <span className="ml-2">{selectedUser.lastActive}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <span className="text-muted-foreground">Login Count:</span>
                        <span className="ml-2">{selectedUser.loginCount}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <span className="text-muted-foreground">Last Login:</span>
                        <span className="ml-2">{selectedUser.lastLogin}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Actions */}
                <div className="flex justify-end space-x-2">
                  <Button variant="outline">
                    <Mail className="mr-2 h-4 w-4" />
                    Send Email
                  </Button>
                  <Button variant="outline">
                    <Edit className="mr-2 h-4 w-4" />
                    Edit User
                  </Button>
                  <Button 
                    variant={selectedUser.status === 'active' ? 'secondary' : 'default'}
                  >
                    {selectedUser.status === 'active' ? (
                      <>
                        <UserX className="mr-2 h-4 w-4" />
                        Deactivate
                      </>
                    ) : (
                      <>
                        <UserCheck className="mr-2 h-4 w-4" />
                        Activate
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
