import React from 'react';
import { Activity, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';
import { SystemOverview } from './SystemOverview';
import { AlertsPanel } from './AlertsPanel';
import { RecentActivity } from './RecentActivity';
import { QuickStats } from './QuickStats';

export const Dashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Agricultural Intelligence Dashboard</h2>
        <p className="text-gray-600">Real-time monitoring and AI-powered insights across all agricultural systems</p>
      </div>

      <QuickStats />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2">
          <SystemOverview />
        </div>
        <div>
          <AlertsPanel />
        </div>
      </div>

      <RecentActivity />
    </div>
  );
};