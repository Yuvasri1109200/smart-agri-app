import React from 'react';
import { Sprout, Droplets, Shield, TrendingUp } from 'lucide-react';

export const RecentActivity: React.FC = () => {
  const activities = [
    {
      id: 1,
      type: 'agriculture',
      icon: Sprout,
      title: 'Smart Irrigation Activated',
      description: 'AI triggered precision irrigation for Field #247 based on soil moisture analysis',
      timestamp: '2 minutes ago',
      status: 'completed',
    },
    {
      id: 2,
      type: 'environmental',
      icon: Droplets,
      title: 'Water Quality Analysis',
      description: 'Computer vision detected optimal pH levels in irrigation reservoir WS-15',
      timestamp: '15 minutes ago',
      status: 'in-progress',
    },
    {
      id: 3,
      type: 'safety',
      icon: Shield,
      title: 'Equipment Safety Check',
      description: 'Predictive maintenance alert generated for harvester unit HV-2847',
      timestamp: '1 hour ago',
      status: 'attention',
    },
    {
      id: 4,
      type: 'system',
      icon: TrendingUp,
      title: 'Crop Yield Prediction',
      description: 'AI model forecasts 15% yield increase based on current growing conditions',
      timestamp: '2 hours ago',
      status: 'completed',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100';
      case 'in-progress':
        return 'text-blue-600 bg-blue-100';
      case 'attention':
        return 'text-yellow-600 bg-yellow-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'agriculture':
        return 'text-green-600 bg-green-100';
      case 'environmental':
        return 'text-cyan-600 bg-cyan-100';
      case 'safety':
        return 'text-red-600 bg-red-100';
      case 'system':
        return 'text-purple-600 bg-purple-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Agricultural Activity</h3>
      
      <div className="space-y-6">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <div key={activity.id} className="flex items-start space-x-4 hover:bg-gray-50 p-3 rounded-lg transition-colors duration-200">
              <div className={`flex-shrink-0 p-2 rounded-lg ${getTypeColor(activity.type)}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">{activity.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                    <p className="text-xs text-gray-500 mt-2">{activity.timestamp}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(activity.status)}`}>
                    {activity.status.replace('-', ' ')}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <button className="w-full mt-6 py-2 px-4 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-medium">
        View Complete Activity Log
      </button>
    </div>
  );
};