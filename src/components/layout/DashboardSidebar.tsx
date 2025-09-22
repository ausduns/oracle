import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuthContext';
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger, SidebarFooter, SidebarSeparator } from '@/components/ui/sidebar';
import { Home, BookText, ExternalLink, MessageSquare, Settings, FilePen, ChevronLeft, Download, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
const DashboardSidebar = ({
  children
}: {
  children: React.ReactNode;
}) => {
  const {
    user
  } = useAuth();
  const location = useLocation();
  const menuItems = [{
    name: "My Readings",
    path: "/my-readings",
    icon: Home,
    primary: true
  }, {
    name: "Saved Questions",
    path: "/saved-questions",
    icon: FilePen
  }, {
    name: "Books",
    path: "/books",
    icon: BookText
  }, {
    name: "Links",
    path: "/links",
    icon: ExternalLink,
    external: true
  }, {
    name: "Forum",
    path: "/forum",
    icon: MessageSquare,
    badge: "New"
  }];
  return <SidebarProvider defaultOpen={true}>
      <div className="min-h-screen flex bg-background">
        <Sidebar variant="inset" side="left" collapsible="icon">
          <SidebarHeader className="border-b border-border py-4">
            <Link to="/consult" className="flex items-center px-4 space-x-3">
              <img src="/lovable-uploads/cfeb8f30-10be-44d2-bda2-6078b5528565.png" alt="I Ching Oracle Logo" className="h-8 w-8" />
              <h3 className="text-xl font-serif">
                <span>I Ching</span>
                <span className="text-accent ml-1">Oracle</span>
              </h3>
            </Link>
          </SidebarHeader>
          
          <SidebarContent className="px-0 py-[15px] mx-[5px]">
            <SidebarMenu>
              {menuItems.map(item => <SidebarMenuItem key={item.name}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <SidebarMenuButton asChild isActive={location.pathname === item.path} tooltip={item.name} className={`w-full transition-colors hover:bg-muted/50 ${location.pathname === item.path ? 'bg-accent/10 text-accent hover:bg-accent/20' : ''}`}>
                        {item.external ? <a href={item.path} target="_blank" rel="noopener noreferrer" className="flex items-center w-full gap-3 px-4 py-2">
                            <item.icon className="h-5 w-5" />
                            <span className="flex-1 font-medium">{item.name}</span>
                            {item.badge && <span className="text-xs font-medium bg-accent/10 text-accent px-2 py-0.5 rounded-full">
                                {item.badge}
                              </span>}
                          </a> : <Link to={item.path} className="flex items-center w-full gap-3 px-4 py-2">
                            <item.icon className="h-5 w-5" />
                            <span className="flex-1 font-medium">{item.name}</span>
                            {item.badge && <span className="text-xs font-medium bg-accent/10 text-accent px-2 py-0.5 rounded-full">
                                {item.badge}
                              </span>}
                          </Link>}
                      </SidebarMenuButton>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="bg-background border-border">
                      {item.name}
                    </TooltipContent>
                  </Tooltip>
                </SidebarMenuItem>)}
            </SidebarMenu>

            <SidebarSeparator className="my-4" />

            <SidebarMenu>
              <SidebarMenuItem>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <SidebarMenuButton asChild isActive={location.pathname === '/settings'} tooltip="Settings" className={`w-full transition-colors hover:bg-muted/50 ${location.pathname === '/settings' ? 'bg-accent/10 text-accent hover:bg-accent/20' : ''}`}>
                      <Link to="/settings" className="flex items-center w-full gap-3 px-4 py-2">
                        <Settings className="h-5 w-5" />
                        <span className="flex-1 font-medium">Settings</span>
                      </Link>
                    </SidebarMenuButton>
                  </TooltipTrigger>
                  <TooltipContent side="right" className="bg-background border-border">
                    Settings
                  </TooltipContent>
                </Tooltip>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          
          <SidebarFooter className="border-t border-border p-4">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border border-border">
                  <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${user?.email || 'Guest'}`} alt="User avatar" />
                  <AvatarFallback><User className="h-5 w-5 text-muted-foreground" /></AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm font-medium truncate">{user?.email || 'Guest'}</p>
                  <p className="text-xs text-muted-foreground">Free Plan</p>
                </div>
              </div>
              
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                <Link to="/pricing">Upgrade Plan</Link>
              </Button>
              
              <div className="flex justify-center">
                <SidebarTrigger />
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>
        
        <div className="flex-1 flex flex-col">
          <div className="md:hidden p-4 bg-background border-b">
            <SidebarTrigger />
          </div>
          <main className="flex-1 overflow-auto transition-all duration-300 ease-in-out">
            <div className="mx-auto max-w-5xl px-4 py-6">
              {children}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>;
};
export default DashboardSidebar;