import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { AgricultureModule } from './components/AgricultureModule';
import { EnvironmentalModule } from './components/EnvironmentalModule';
import { SafetyModule } from './components/SafetyModule';
import { SettingsModule } from './components/SettingsModule';

function App() {
  const [activeModule, setActiveModule] = useState('dashboard');

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <Dashboard />;
      case 'agriculture':
        return <AgricultureModule />;
      case 'environmental':
        return <EnvironmentalModule />;
      case 'safety':
        return <SafetyModule />;
      case 'settings':
        return <SettingsModule />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation activeModule={activeModule} setActiveModule={setActiveModule} />
      <main className="transition-all duration-300 ease-in-out">
        {renderActiveModule()}
      </main>
    </div>
  );
}

export default App;