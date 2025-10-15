"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  User,
  ShoppingCart,
  Users,
  Grid3X3,
  UserCircle,
  MoreHorizontal,
  Lock,
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  Home,
  CreditCard,
  BarChart3,
  FileText,
  Settings,
  BookOpen,
  Package,
  Plus,
  ShoppingBag,
  Share2,
  UserPlus,
  Eye,
  Columns3,
  Table,
  Calendar,
  MessageSquare,
  Bell,
  AlertTriangle
} from "lucide-react";

const navigationItems = [
  {
    title: "Main",
    items: [
      {
        title: "Dashboard",
        href: "/dashboard",
        icon: Home
      },
      {
        title: "Account",
        href: "/dashboard/account",
        icon: User,
        hasDropdown: true,
        subItems: [
          {
            title: "Billing",
            href: "/dashboard/account/billing",
            icon: CreditCard
          },
          {
            title: "Applications",
            href: "/dashboard/account/applications",
            icon: BarChart3
          },
          {
            title: "Invoices",
            href: "/dashboard/account/invoices",
            icon: FileText
          },
          {
            title: "Settings",
            href: "/dashboard/account/settings",
            icon: Settings
          },
          {
            title: "All Courses",
            href: "/dashboard/account/courses",
            icon: BookOpen
          }
        ]
      },
      {
        title: "Ecommerce",
        href: "/dashboard/ecommerce",
        icon: ShoppingCart,
        hasDropdown: true,
        subItems: [
          {
            title: "Dashboard",
            href: "/dashboard/ecommerce",
            icon: BarChart3
          },
          {
            title: "New Product",
            href: "/dashboard/ecommerce/products/new",
            icon: Plus
          },
          {
            title: "Products",
            href: "/dashboard/ecommerce/products",
            icon: Package
          },
          {
            title: "Orders",
            href: "/dashboard/ecommerce/orders",
            icon: ShoppingBag
          },
          {
            title: "Referrals",
            href: "/dashboard/ecommerce/referrals",
            icon: Share2
          }
        ]
      },
      {
        title: "Users",
        href: "/dashboard/users",
        icon: Users,
        hasDropdown: true,
        subItems: [
          {
            title: "Overview",
            href: "/dashboard/users",
            icon: Eye
          },
          {
            title: "New User",
            href: "/dashboard/users/new",
            icon: UserPlus
          },
          {
            title: "Reports",
            href: "/dashboard/users/reports",
            icon: BarChart3
          }
        ]
      }
    ]
  },
  {
    title: "Apps",
    items: [
      {
        title: "Applications",
        href: "/dashboard/applications",
        icon: Grid3X3,
        hasDropdown: true,
        subItems: [
          {
            title: "Overview",
            href: "/dashboard/applications",
            icon: Grid3X3
          },
          {
            title: "Kanban Board",
            href: "/dashboard/applications/kanban",
            icon: Columns3
          },
          {
            title: "Data Tables",
            href: "/dashboard/applications/tables",
            icon: Table
          },
          {
            title: "Calendar",
            href: "/dashboard/applications/calendar",
            icon: Calendar
          }
        ]
      }
    ]
  },
  {
    title: "Account",
    items: [
      {
        title: "Profile",
        href: "/dashboard/profile",
        icon: UserCircle,
        hasDropdown: true,
        subItems: [
          {
            title: "Overview",
            href: "/dashboard/profile",
            icon: UserCircle
          },
          {
            title: "Settings",
            href: "/dashboard/profile/settings",
            icon: Settings
          },
          {
            title: "News Feed",
            href: "/dashboard/profile/feed",
            icon: MessageSquare
          }
        ]
      },
      {
        title: "Authentication",
        href: "/dashboard/authentication",
        icon: Lock,
        hasDropdown: true,
        subItems: [
          {
            title: "Overview",
            href: "/dashboard/authentication",
            icon: Lock
          },
          {
            title: "Sign In",
            href: "/dashboard/authentication/signin",
            icon: UserCircle
          },
          {
            title: "Sign Up",
            href: "/dashboard/authentication/signup",
            icon: UserPlus
          },
          {
            title: "Verification",
            href: "/dashboard/authentication/verification",
            icon: Settings
          },
          {
            title: "Forgot Password",
            href: "/dashboard/authentication/forgot-password",
            icon: MoreHorizontal
          }
        ]
      }
    ]
  },
  {
    title: "Misc",
    items: [
      {
        title: "Others",
        href: "/dashboard/others",
        icon: MoreHorizontal,
        hasDropdown: true,
        subItems: [
          {
            title: "Overview",
            href: "/dashboard/others",
            icon: MoreHorizontal
          },
          {
            title: "Notifications",
            href: "/dashboard/others/notifications",
            icon: Bell
          },
          {
            title: "Pricing",
            href: "/dashboard/others/pricing",
            icon: CreditCard
          },
          {
            title: "404 Error",
            href: "/dashboard/others/404",
            icon: AlertTriangle
          },
          {
            title: "Messages",
            href: "/dashboard/others/messages",
            icon: MessageSquare
          }
        ]
      }
    ]
  }
];

export default function Sidebar({ collapsed, onToggleCollapse, className }) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState({});

  const toggleExpanded = (itemTitle) => {
    setExpandedItems(prev => ({
      ...prev,
      [itemTitle]: !prev[itemTitle]
    }));
  };

  const isItemActive = (item) => {
    if (item.hasDropdown && item.subItems) {
      return item.subItems.some(subItem => pathname === subItem.href) || pathname === item.href;
    }
    return pathname === item.href;
  };

  const isSubItemActive = (subItem) => {
    return pathname === subItem.href;
  };

  return (
    <div className={cn(
      "fixed inset-y-0 left-0 z-50 flex flex-col bg-card border-r border-border transition-all duration-300",
      collapsed ? "w-16" : "w-64",
      className
    )}>
      {/* Header */}
      <div className="flex h-14 items-center border-b border-border px-4">
        {!collapsed && (
          <Link href="/dashboard" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Grid3X3 className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">Dashboard</span>
          </Link>
        )}
        {collapsed && (
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center mx-auto">
            <Grid3X3 className="h-4 w-4 text-primary-foreground" />
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleCollapse}
          className={cn(
            "ml-auto h-8 w-8",
            collapsed && "mx-auto ml-0 mt-2"
          )}
        >
          <ChevronLeft className={cn(
            "h-4 w-4 transition-transform",
            collapsed && "rotate-180"
          )} />
        </Button>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-6">
          {navigationItems.map((section, sectionIndex) => (
            <div key={section.title}>
              {!collapsed && (
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  {section.title}
                </h3>
              )}
              
              <nav className="space-y-1">
                {section.items.map((item) => {
                  const isActive = isItemActive(item);
                  const Icon = item.icon;
                  const isExpanded = expandedItems[item.title];
                  
                  if (item.hasDropdown && !collapsed) {
                    return (
                      <div key={item.title} className="space-y-1">
                        <Button
                          variant={isActive ? "secondary" : "ghost"}
                          className={cn(
                            "w-full justify-start h-9 px-3",
                            isActive && "bg-secondary text-secondary-foreground font-medium"
                          )}
                          onClick={() => toggleExpanded(item.title)}
                        >
                          <Icon className="h-4 w-4 shrink-0 mr-2" />
                          <span className="truncate flex-1 text-left">{item.title}</span>
                          {isExpanded ? (
                            <ChevronDown className="h-4 w-4 shrink-0 transition-transform" />
                          ) : (
                            <ChevronRight className="h-4 w-4 shrink-0 transition-transform" />
                          )}
                        </Button>
                        
                        {isExpanded && (
                          <div className="ml-6 space-y-1 border-l-2 border-muted pl-4">
                            {item.subItems?.map((subItem) => {
                              const SubIcon = subItem.icon;
                              const isSubActive = isSubItemActive(subItem);
                              
                              return (
                                <Link key={subItem.href} href={subItem.href}>
                                  <Button
                                    variant={isSubActive ? "secondary" : "ghost"}
                                    className={cn(
                                      "w-full justify-start h-8 px-2 text-sm",
                                      isSubActive && "bg-secondary text-secondary-foreground font-medium"
                                    )}
                                  >
                                    <SubIcon className="h-3 w-3 shrink-0 mr-2" />
                                    <span className="truncate">{subItem.title}</span>
                                  </Button>
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  }
                  
                  return (
                    <Link key={item.href} href={item.href}>
                      <Button
                        variant={isActive ? "secondary" : "ghost"}
                        className={cn(
                          "w-full justify-start h-9 px-3",
                          collapsed ? "px-0 justify-center" : "px-3",
                          isActive && "bg-secondary text-secondary-foreground font-medium"
                        )}
                      >
                        <Icon className={cn(
                          "h-4 w-4 shrink-0",
                          collapsed ? "" : "mr-2"
                        )} />
                        {!collapsed && (
                          <span className="truncate">{item.title}</span>
                        )}
                      </Button>
                    </Link>
                  );
                })}
              </nav>
              
              {sectionIndex < navigationItems.length - 1 && !collapsed && (
                <Separator className="mt-4" />
              )}
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Footer */}
      {!collapsed && (
        <div className="border-t border-border p-4">
          <div className="text-xs text-muted-foreground text-center">
            © 2025 AskCodi Dashboard
          </div>
        </div>
      )}
    </div>
  );
}
