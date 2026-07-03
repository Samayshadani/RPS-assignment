import { useState, useEffect } from 'react'
import { DashboardLayout } from './layouts/DashboardLayout'
import { DashboardOverview } from './features/dashboard/DashboardOverview'
import { LeaveManagement } from './features/leaves/LeaveManagement'
import { TeamDirectory } from './features/directory/TeamDirectory'
import { Announcements } from './features/announcements/Announcements'
import { AIChatAssistant } from './features/ai/AIChatAssistant'
import { useAppStore } from './store/useAppStore'

function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const { theme } = useAppStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard': return <DashboardOverview />;
      case 'leaves': return <LeaveManagement />;
      case 'directory': return <TeamDirectory />;
      case 'announcements': return <Announcements />;
      default: return <DashboardOverview />;
    }
  };

  return (
    <div className="font-sans antialiased text-foreground bg-background min-h-screen selection:bg-brand-500/30">
      <DashboardLayout currentTab={currentTab} setCurrentTab={setCurrentTab}>
        {renderContent()}
      </DashboardLayout>
      <AIChatAssistant />
    </div>
  )
}

export default App
