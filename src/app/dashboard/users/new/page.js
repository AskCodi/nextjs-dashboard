"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import Link from "next/link";
import { 
  ArrowLeft,
  Upload,
  User,
  Shield,
  Settings,
  FileText,
  Save,
  Send,
  AlertCircle,
  CheckCircle,
  Camera
} from "lucide-react";

const roles = [
  { value: "admin", label: "Administrator", description: "Full system access" },
  { value: "editor", label: "Editor", description: "Can create and edit content" },
  { value: "moderator", label: "Moderator", description: "Can moderate content and users" },
  { value: "user", label: "User", description: "Basic user access" },
  { value: "viewer", label: "Viewer", description: "Read-only access" }
];

const permissions = [
  { id: "users.read", label: "View Users", category: "Users" },
  { id: "users.create", label: "Create Users", category: "Users" },
  { id: "users.edit", label: "Edit Users", category: "Users" },
  { id: "users.delete", label: "Delete Users", category: "Users" },
  { id: "content.read", label: "View Content", category: "Content" },
  { id: "content.create", label: "Create Content", category: "Content" },
  { id: "content.edit", label: "Edit Content", category: "Content" },
  { id: "content.delete", label: "Delete Content", category: "Content" },
  { id: "reports.view", label: "View Reports", category: "Reports" },
  { id: "reports.export", label: "Export Reports", category: "Reports" },
  { id: "settings.view", label: "View Settings", category: "Settings" },
  { id: "settings.edit", label: "Edit Settings", category: "Settings" }
];

const departments = ["Engineering", "Marketing", "Sales", "Support", "HR", "Finance", "Operations"];
const timezones = [
  "UTC-12:00", "UTC-11:00", "UTC-10:00", "UTC-09:00", "UTC-08:00", "UTC-07:00",
  "UTC-06:00", "UTC-05:00", "UTC-04:00", "UTC-03:00", "UTC-02:00", "UTC-01:00",
  "UTC+00:00", "UTC+01:00", "UTC+02:00", "UTC+03:00", "UTC+04:00", "UTC+05:00",
  "UTC+05:30", "UTC+06:00", "UTC+07:00", "UTC+08:00", "UTC+09:00", "UTC+10:00",
  "UTC+11:00", "UTC+12:00"
];

export default function NewUserPage() {
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    avatar: null,
    
    // Role & Permissions
    role: '',
    customPermissions: [],
    
    // Account Settings
    status: 'active',
    emailNotifications: true,
    pushNotifications: false,
    twoFactorAuth: false,
    sendInvitation: true,
    
    // Profile Details
    bio: '',
    department: '',
    jobTitle: '',
    location: '',
    timezone: 'UTC+00:00',
    startDate: ''
  });

  const [errors, setErrors] = useState({});
  const [activeTab, setActiveTab] = useState("personal");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handlePermissionChange = (permissionId, checked) => {
    setFormData(prev => ({
      ...prev,
      customPermissions: checked
        ? [...prev.customPermissions, permissionId]
        : prev.customPermissions.filter(id => id !== permissionId)
    }));
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, avatar: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Personal Information validation
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    
    // Role validation
    if (!formData.role) newErrors.role = 'Role selection is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (isDraft = false) => {
    if (!isDraft && !validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Submitting user:', { ...formData, status: isDraft ? 'draft' : 'active' });
    
    setIsSubmitting(false);
    alert(`User ${isDraft ? 'saved as draft' : 'created'} successfully!`);
  };

  const getRolePermissions = (roleValue) => {
    const rolePermissions = {
      admin: permissions.map(p => p.id),
      editor: permissions.filter(p => !p.id.includes('delete') && !p.id.includes('settings.edit')).map(p => p.id),
      moderator: permissions.filter(p => p.category === 'Users' || p.category === 'Content').map(p => p.id),
      user: permissions.filter(p => p.id.includes('read') || p.id.includes('view')).map(p => p.id),
      viewer: permissions.filter(p => p.id.includes('read') || p.id.includes('view')).slice(0, 4).map(p => p.id)
    };
    return rolePermissions[roleValue] || [];
  };

  const handleRoleChange = (roleValue) => {
    setFormData(prev => ({
      ...prev,
      role: roleValue,
      customPermissions: getRolePermissions(roleValue)
    }));
  };

  const getCompletionPercentage = () => {
    const requiredFields = ['firstName', 'lastName', 'email', 'role'];
    const completedFields = requiredFields.filter(field => formData[field].trim()).length;
    const optionalFields = ['phone', 'bio', 'department', 'jobTitle'];
    const completedOptional = optionalFields.filter(field => formData[field].trim()).length;
    
    return Math.round(((completedFields + (completedOptional * 0.5)) / (requiredFields.length + (optionalFields.length * 0.5))) * 100);
  };

  const permissionsByCategory = permissions.reduce((acc, permission) => {
    if (!acc[permission.category]) {
      acc[permission.category] = [];
    }
    acc[permission.category].push(permission);
    return acc;
  }, {});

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
              text="Create New User" 
              className="text-3xl font-bold tracking-tight"
              duration={120}
            />
            <p className="text-muted-foreground mt-1">
              Add a new user to your organization
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <AnimatedGradientText>
            {getCompletionPercentage()}% Complete
          </AnimatedGradientText>
        </div>
      </div>

      {/* Progress Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Form Progress</span>
            <span className="text-sm text-muted-foreground">{getCompletionPercentage()}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${getCompletionPercentage()}%` }}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-4">
        {/* Form Navigation */}
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">Form Sections</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <nav className="space-y-1 px-3 pb-3">
              <button
                onClick={() => setActiveTab("personal")}
                className={`w-full flex items-center space-x-2 px-3 py-2 text-left rounded-md transition-colors ${
                  activeTab === "personal" 
                    ? "bg-primary text-primary-foreground" 
                    : "hover:bg-muted"
                }`}
              >
                <User className="h-4 w-4" />
                <span className="text-sm">Personal Info</span>
                {(formData.firstName && formData.lastName && formData.email) && (
                  <CheckCircle className="h-3 w-3 text-green-500 ml-auto" />
                )}
              </button>

              <button
                onClick={() => setActiveTab("role")}
                className={`w-full flex items-center space-x-2 px-3 py-2 text-left rounded-md transition-colors ${
                  activeTab === "role" 
                    ? "bg-primary text-primary-foreground" 
                    : "hover:bg-muted"
                }`}
              >
                <Shield className="h-4 w-4" />
                <span className="text-sm">Role & Permissions</span>
                {formData.role && (
                  <CheckCircle className="h-3 w-3 text-green-500 ml-auto" />
                )}
              </button>

              <button
                onClick={() => setActiveTab("account")}
                className={`w-full flex items-center space-x-2 px-3 py-2 text-left rounded-md transition-colors ${
                  activeTab === "account" 
                    ? "bg-primary text-primary-foreground" 
                    : "hover:bg-muted"
                }`}
              >
                <Settings className="h-4 w-4" />
                <span className="text-sm">Account Settings</span>
              </button>

              <button
                onClick={() => setActiveTab("profile")}
                className={`w-full flex items-center space-x-2 px-3 py-2 text-left rounded-md transition-colors ${
                  activeTab === "profile" 
                    ? "bg-primary text-primary-foreground" 
                    : "hover:bg-muted"
                }`}
              >
                <FileText className="h-4 w-4" />
                <span className="text-sm">Profile Details</span>
              </button>
            </nav>
          </CardContent>
        </Card>

        {/* Form Content */}
        <div className="md:col-span-3">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            {/* Personal Information */}
            <TabsContent value="personal">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="h-5 w-5" />
                    <span>Personal Information</span>
                  </CardTitle>
                  <CardDescription>
                    Basic user information and contact details
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Avatar Upload */}
                  <div className="flex items-center space-x-6">
                    <div className="relative">
                      <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                        {formData.avatar ? (
                          <img src={formData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                        ) : (
                          <User className="h-8 w-8 text-muted-foreground" />
                        )}
                      </div>
                      <button
                        onClick={() => document.getElementById('avatar-upload').click()}
                        className="absolute bottom-0 right-0 p-1 bg-primary rounded-full text-primary-foreground hover:bg-primary/90"
                      >
                        <Camera className="h-3 w-3" />
                      </button>
                      <input
                        id="avatar-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarUpload}
                        className="hidden"
                      />
                    </div>
                    <div>
                      <h4 className="font-medium">Profile Picture</h4>
                      <p className="text-sm text-muted-foreground">Upload a profile picture for the user</p>
                      <Button variant="outline" size="sm" className="mt-2" onClick={() => document.getElementById('avatar-upload').click()}>
                        <Upload className="mr-2 h-3 w-3" />
                        Choose Image
                      </Button>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        placeholder="Enter first name"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className={errors.firstName ? "border-red-500" : ""}
                      />
                      {errors.firstName && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-3 w-3 mr-1" />
                          {errors.firstName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        placeholder="Enter last name"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className={errors.lastName ? "border-red-500" : ""}
                      />
                      {errors.lastName && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-3 w-3 mr-1" />
                          {errors.lastName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="user@example.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className={errors.email ? "border-red-500" : ""}
                      />
                      {errors.email && (
                        <p className="text-sm text-red-500 flex items-center">
                          <AlertCircle className="h-3 w-3 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        placeholder="+1 (555) 123-4567"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Role & Permissions */}
            <TabsContent value="role">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="h-5 w-5" />
                    <span>Role & Permissions</span>
                  </CardTitle>
                  <CardDescription>
                    Define user access level and specific permissions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="role">User Role *</Label>
                    <Select value={formData.role} onValueChange={handleRoleChange}>
                      <SelectTrigger className={errors.role ? "border-red-500" : ""}>
                        <SelectValue placeholder="Select a role" />
                      </SelectTrigger>
                      <SelectContent>
                        {roles.map((role) => (
                          <SelectItem key={role.value} value={role.value}>
                            <div>
                              <div className="font-medium">{role.label}</div>
                              <div className="text-sm text-muted-foreground">{role.description}</div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.role && (
                      <p className="text-sm text-red-500 flex items-center">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        {errors.role}
                      </p>
                    )}
                  </div>

                  {formData.role && (
                    <div className="space-y-4">
                      <Separator />
                      <div>
                        <h4 className="font-medium mb-4">Custom Permissions</h4>
                        <p className="text-sm text-muted-foreground mb-4">
                          Override default role permissions or add specific access controls
                        </p>
                        
                        <div className="space-y-6">
                          {Object.entries(permissionsByCategory).map(([category, perms]) => (
                            <div key={category} className="space-y-3">
                              <h5 className="font-medium text-sm">{category}</h5>
                              <div className="grid gap-3 pl-4">
                                {perms.map((permission) => (
                                  <div key={permission.id} className="flex items-center space-x-2">
                                    <Checkbox
                                      id={permission.id}
                                      checked={formData.customPermissions.includes(permission.id)}
                                      onCheckedChange={(checked) => handlePermissionChange(permission.id, checked)}
                                    />
                                    <Label htmlFor={permission.id} className="text-sm">
                                      {permission.label}
                                    </Label>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Account Settings */}
            <TabsContent value="account">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Settings className="h-5 w-5" />
                    <span>Account Settings</span>
                  </CardTitle>
                  <CardDescription>
                    Configure account status and notification preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="status">Account Status</Label>
                    <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                        <SelectItem value="pending">Pending Verification</SelectItem>
                        <SelectItem value="suspended">Suspended</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h4 className="font-medium">Notifications</h4>
                    
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="emailNotifications">Email Notifications</Label>
                        <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                      </div>
                      <Switch
                        id="emailNotifications"
                        checked={formData.emailNotifications}
                        onCheckedChange={(checked) => handleInputChange('emailNotifications', checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="pushNotifications">Push Notifications</Label>
                        <p className="text-sm text-muted-foreground">Receive browser push notifications</p>
                      </div>
                      <Switch
                        id="pushNotifications"
                        checked={formData.pushNotifications}
                        onCheckedChange={(checked) => handleInputChange('pushNotifications', checked)}
                      />
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h4 className="font-medium">Security</h4>
                    
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="twoFactorAuth">Two-Factor Authentication</Label>
                        <p className="text-sm text-muted-foreground">Require 2FA for login</p>
                      </div>
                      <Switch
                        id="twoFactorAuth"
                        checked={formData.twoFactorAuth}
                        onCheckedChange={(checked) => handleInputChange('twoFactorAuth', checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="sendInvitation">Send Invitation Email</Label>
                        <p className="text-sm text-muted-foreground">Send account setup email to user</p>
                      </div>
                      <Switch
                        id="sendInvitation"
                        checked={formData.sendInvitation}
                        onCheckedChange={(checked) => handleInputChange('sendInvitation', checked)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Profile Details */}
            <TabsContent value="profile">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>Profile Details</span>
                  </CardTitle>
                  <CardDescription>
                    Additional information and organizational details
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      placeholder="Tell us about this user..."
                      rows={3}
                      value={formData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="department">Department</Label>
                      <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map((dept) => (
                            <SelectItem key={dept} value={dept.toLowerCase()}>
                              {dept}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="jobTitle">Job Title</Label>
                      <Input
                        id="jobTitle"
                        placeholder="e.g. Senior Developer"
                        value={formData.jobTitle}
                        onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        placeholder="e.g. New York, NY"
                        value={formData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timezone">Timezone</Label>
                      <Select value={formData.timezone} onValueChange={(value) => handleInputChange('timezone', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {timezones.map((tz) => (
                            <SelectItem key={tz} value={tz}>
                              {tz}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => handleInputChange('startDate', e.target.value)}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Action Buttons */}
          <Card className="mt-6">
            <CardContent className="p-4">
              <div className="flex justify-between items-center">
                <Button variant="outline" onClick={() => handleSubmit(true)} disabled={isSubmitting}>
                  <Save className="mr-2 h-4 w-4" />
                  Save as Draft
                </Button>
                
                <div className="flex space-x-2">
                  <Button variant="outline">
                    Preview
                  </Button>
                  <ShimmerButton onClick={() => handleSubmit(false)} disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>Creating...</>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Create User
                      </>
                    )}
                  </ShimmerButton>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
