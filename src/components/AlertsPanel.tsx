import React from 'react';
import { AlertTriangle, CheckCircle, Clock, Info } from 'lucide-react';

export const AlertsPanel: React.FC = () => {
  const alerts = [
    {
      id: 1,
      type: 'warning',
      title: 'Low Soil Moisture',
      message: 'Field #247 moisture levels below optimal range for wheat growth',
      time: '5 min ago',
      severity: 'medium',
    },
    {
      id: 2,
      type: 'error',
      title: 'Nutrient Deficiency',
      message: 'Critical nitrogen levels detected in Field #156',
      time: '12 min ago',
      severity: 'high',
    },
    {
      id: 3,
      type: 'success',
      title: 'Irrigation Complete',
      message: 'Automated irrigation cycle completed successfully',
      time: '1 hour ago',
      severity: 'low',
    },
    {
      id: 4,
      type: 'info',
      title: 'Weather Update',
      message: 'Favorable conditions predicted for next 48 hours',
      time: '2 hours ago',
      severity: 'low',
    },
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case 'error':
        return <AlertTriangle className="w-5 h-5 text-red-600" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'info':
        return <Info className="w-5 h-5 text-blue-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

  const getAlertBorder = (type: string) => {
    switch (type) {
      case 'warning':
        return 'border-l-yellow-500';
      case 'error':
        return 'border-l-red-500';
      case 'success':
        return 'border-l-green-500';
      case 'info':
        return 'border-l-blue-500';
      default:
        return 'border-l-gray-500';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Recent Alerts</h3>
        <span className="text-sm text-gray-500">{alerts.length} active</span>
      </div>
      
      <div className="space-y-4">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`p-4 rounded-lg border-l-4 ${getAlertBorder(alert.type)} bg-gray-50 hover:bg-gray-100 transition-colors duration-200 cursor-pointer`}
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-0.5">
                {getAlertIcon(alert.type)}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900">{alert.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-500">{alert.time}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    alert.severity === 'high' 
                      ? 'bg-red-100 text-red-800' 
                      : alert.severity === 'medium'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {alert.severity}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-6 py-2 px-4 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors duration-200 font-medium">
        View All Alerts
      </button>
    </div>
  );
};