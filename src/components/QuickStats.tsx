import React from 'react';
import { Sprout, Database, Wifi, Brain } from 'lucide-react';

export const QuickStats: React.FC = () => {
  const stats = [
    {
      name: 'Active Farm Sensors',
      value: '1,247',
      change: '+12%',
      changeType: 'positive',
      icon: Sprout,
    },
    {
      name: 'Data Points Collected',
      value: '2.4M',
      change: '+5.4%',
      changeType: 'positive',
      icon: Database,
    },
    {
      name: 'Network Coverage',
      value: '99.9%',
      change: '+0.1%',
      changeType: 'positive',
      icon: Wifi,
    },
    {
      name: 'AI Recommendations',
      value: '847',
      change: '+23%',
      changeType: 'positive',
      icon: Brain,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.name} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                <div className="flex items-center mt-2">
                  <span className={`text-sm font-medium ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change}
                  </span>
                  <span className="text-sm text-gray-500 ml-2">vs last month</span>
                </div>
              </div>
              <div className={`p-3 rounded-lg ${
                stat.changeType === 'positive' ? 'bg-green-100' : 'bg-red-100'
              }`}>
                <Icon className={`w-6 h-6 ${
                  stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                }`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};