import { useState } from 'react';
import AppSidebar from '../AppSidebar';
import { SidebarProvider } from "@/components/ui/sidebar";

export default function AppSidebarExample() {
  const [activeSection, setActiveSection] = useState("/command");

  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar 
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
        <div className="flex-1 p-4 bg-background">
          <p className="text-muted-foreground">Active section: {activeSection}</p>
        </div>
      </div>
    </SidebarProvider>
  );
}