"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import Sidebar from "./sidebar";
import TopNav from "./top-nav";
import MobileNav from "./mobile-nav";

export default function DashboardShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Navigation Overlay */}
      <MobileNav 
        open={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />
      
      {/* Desktop Sidebar */}
      <Sidebar 
        collapsed={sidebarCollapsed} 
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        className="hidden lg:flex"
      />
      
      {/* Main Content Area */}
      <div className={cn(
        "lg:pl-64 transition-all duration-300",
        sidebarCollapsed && "lg:pl-16"
      )}>
        {/* Top Navigation */}
        <TopNav 
          onMenuClick={() => setSidebarOpen(true)}
          onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          sidebarCollapsed={sidebarCollapsed}
        />
        
        {/* Main Content */}
        <main className="p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
