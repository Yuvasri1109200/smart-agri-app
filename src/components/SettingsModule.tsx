import React, { useState } from 'react';
import { Settings, Globe, Download, Bell, Database, Wifi, Lock } from 'lucide-react';

export const SettingsModule: React.FC = () => {
  const [language, setLanguage] = useState('en');
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    alerts: true,
  });

  const [exportFormat, setExportFormat] = useState('csv');

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
  ];

  const exportFormats = [
    { value: 'csv', name: 'CSV', description: 'Comma-separated values for spreadsheets' },
    { value: 'json', name: 'JSON', description: 'JavaScript Object Notation for APIs' },
    { value: 'xml', name: 'XML', description: 'Extensible Markup Language' },
    { value: 'pdf', name: 'PDF', description: 'Portable Document Format for reports' },
  ];

  const systemMetrics = [
    { name: 'Database Size', value: '2.4 GB', status: 'healthy', icon: Database },
    { name: 'Network Latency', value: '12ms', status: 'excellent', icon: Wifi },
    { name: 'API Response Time', value: '150ms', status: 'good', icon: Settings },
    { name: 'Data Processing', value: '99.8%', status: 'excellent', icon: Database },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent':
        return 'text-green-600 bg-green-100';
      case 'good':
        return 'text-blue-600 bg-blue-100';
      case 'healthy':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const handleExport = (type: string) => {
    // Mock export functionality
    alert(`Exporting ${type} data in ${exportFormat} format...`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Platform Settings</h2>
        <p className="text-gray-600">Configure system preferences, languages, and data management</p>
      </div>

      {/* System Status */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center space-x-2">
          <Settings className="w-5 h-5" />
          <span>System Status</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {systemMetrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div key={metric.name} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${getStatusColor(metric.status)}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">{metric.name}</p>
                    <p className="text-xl font-bold text-gray-900">{metric.value}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(metric.status)}`}>
                      {metric.status}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Language Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center space-x-2">
            <Globe className="w-5 h-5" />
            <span>Multi-Language Support</span>
          </h3>
          <div className="space-y-3">
            {languages.map((lang) => (
              <div
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                  language === lang.code
                    ? 'border-blue-200 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{lang.flag}</span>
                  <div>
                    <h4 className="font-medium text-gray-900">{lang.name}</h4>
                    <p className="text-sm text-gray-600">{lang.code.toUpperCase()}</p>
                  </div>
                  {language === lang.code && (
                    <div className="ml-auto">
                      <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center space-x-2">
            <Bell className="w-5 h-5" />
            <span>Notification Preferences</span>
          </h3>
          <div className="space-y-4">
            {Object.entries(notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900 capitalize">{key} Notifications</h4>
                  <p className="text-sm text-gray-600">
                    {key === 'email' && 'Receive alerts via email'}
                    {key === 'push' && 'Browser push notifications'}
                    {key === 'sms' && 'SMS text message alerts'}
                    {key === 'alerts' && 'System alert notifications'}
                  </p>
                </div>
                <button
                  onClick={() => setNotifications(prev => ({ ...prev, [key]: !value }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                    value ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                      value ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Data Export */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center space-x-2">
          <Download className="w-5 h-5" />
          <span>Data Export & Management</span>
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h4 className="font-medium text-gray-900 mb-4">Export Format</h4>
            <div className="space-y-3">
              {exportFormats.map((format) => (
                <div
                  key={format.value}
                  onClick={() => setExportFormat(format.value)}
                  className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                    exportFormat === format.value
                      ? 'border-blue-200 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div>
                      <h4 className="font-medium text-gray-900">{format.name}</h4>
                      <p className="text-sm text-gray-600">{format.description}</p>
                    </div>
                    {exportFormat === format.value && (
                      <div className="ml-auto">
                        <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-4">Export Data</h4>
            <div className="space-y-3">
              <button
                onClick={() => handleExport('agriculture')}
                className="w-full p-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors duration-200 text-left"
              >
                <h4 className="font-medium">Agriculture Data</h4>
                <p className="text-sm">Soil conditions, NPK values, moisture levels</p>
              </button>
              
              <button
                onClick={() => handleExport('environmental')}
                className="w-full p-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors duration-200 text-left"
              >
                <h4 className="font-medium">Environmental Data</h4>
                <p className="text-sm">Water quality, air quality, microplastic detection</p>
              </button>
              
              <button
                onClick={() => handleExport('safety')}
                className="w-full p-4 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors duration-200 text-left"
              >
                <h4 className="font-medium">Safety Data</h4>
                <p className="text-sm">Health monitoring, fall detection, alerts</p>
              </button>
              
              <button
                onClick={() => handleExport('all')}
                className="w-full p-4 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors duration-200 text-left"
              >
                <h4 className="font-medium">Complete Dataset</h4>
                <p className="text-sm">All platform data with comprehensive analytics</p>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-gradient-to-r from-gray-700 to-gray-900 rounded-xl shadow-sm p-6 text-white">
        <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
          <Lock className="w-5 h-5" />
          <span>Security & Privacy</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 rounded-lg p-4">
            <h4 className="font-medium mb-2">Data Encryption</h4>
            <p className="text-sm text-gray-300">All data encrypted with AES-256</p>
            <div className="mt-2 flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-xs">Active</span>
            </div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <h4 className="font-medium mb-2">Access Control</h4>
            <p className="text-sm text-gray-300">Role-based permissions system</p>
            <div className="mt-2 flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-xs">Configured</span>
            </div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <h4 className="font-medium mb-2">Audit Logging</h4>
            <p className="text-sm text-gray-300">Complete activity tracking</p>
            <div className="mt-2 flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-xs">Enabled</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};