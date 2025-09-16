import React, { useState } from 'react';
import { Shield, Heart, AlertTriangle, Users } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';

export const SafetyModule: React.FC = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('24h');

  // Mock data for safety monitoring
  const healthData = [
    { time: '00:00', heartRate: 72, bloodPressure: 120, activity: 45 },
    { time: '04:00', heartRate: 68, bloodPressure: 115, activity: 20 },
    { time: '08:00', heartRate: 78, bloodPressure: 125, activity: 80 },
    { time: '12:00', heartRate: 85, bloodPressure: 130, activity: 95 },
    { time: '16:00', heartRate: 82, bloodPressure: 128, activity: 85 },
    { time: '20:00', heartRate: 75, bloodPressure: 122, activity: 60 },
  ];

  const fallDetectionData = [
    { time: '00:00', alerts: 0, falsePositives: 0, accuracy: 97.2 },
    { time: '04:00', alerts: 1, falsePositives: 0, accuracy: 97.3 },
    { time: '08:00', alerts: 2, falsePositives: 1, accuracy: 96.8 },
    { time: '12:00', alerts: 1, falsePositives: 0, accuracy: 97.5 },
    { time: '16:00', alerts: 3, falsePositives: 1, accuracy: 97.1 },
    { time: '20:00', alerts: 0, falsePositives: 0, accuracy: 97.4 },
  ];

  const riskLevels = [
    { name: 'Low Risk', value: 78, color: '#22c55e' },
    { name: 'Medium Risk', value: 18, color: '#f59e0b' },
    { name: 'High Risk', value: 4, color: '#ef4444' },
  ];

  const monitoredUsers = [
    { id: 1, name: 'John Smith', age: 72, status: 'stable', risk: 'low', location: 'Home' },
    { id: 2, name: 'Mary Johnson', age: 68, status: 'attention', risk: 'medium', location: 'Care Facility' },
    { id: 3, name: 'Robert Davis', age: 75, status: 'stable', risk: 'low', location: 'Home' },
    { id: 4, name: 'Linda Wilson', age: 71, status: 'monitoring', risk: 'high', location: 'Hospital' },
  ];

  const emergencyContacts = [
    { id: 1, name: 'Emergency Services', phone: '911', type: 'emergency' },
    { id: 2, name: 'Family Doctor', phone: '+1 (555) 123-4567', type: 'medical' },
    { id: 3, name: 'Care Coordinator', phone: '+1 (555) 987-6543', type: 'care' },
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'text-green-600 bg-green-100';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100';
      case 'high':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'stable':
        return 'text-green-600 bg-green-100';
      case 'attention':
        return 'text-yellow-600 bg-yellow-100';
      case 'monitoring':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Safety & Healthcare Monitoring</h2>
        <p className="text-gray-600">Predictive AI models for fall detection and health anomaly monitoring</p>
      </div>

      {/* Quick Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <Shield className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Monitored Users</p>
              <p className="text-2xl font-bold text-gray-900">247</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Heart className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Health Alerts</p>
              <p className="text-2xl font-bold text-gray-900">7</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Fall Detection Accuracy</p>
              <p className="text-2xl font-bold text-gray-900">97.3%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Response Time</p>
              <p className="text-2xl font-bold text-gray-900">1.2m</p>
            </div>
          </div>
        </div>
      </div>

      {/* Monitored Users and Risk Assessment */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Monitored Users</h3>
            <div className="flex space-x-2">
              {['24h', '7d', '30d'].map((timeframe) => (
                <button
                  key={timeframe}
                  onClick={() => setSelectedTimeframe(timeframe)}
                  className={`px-3 py-1 text-sm rounded-lg transition-colors duration-200 ${
                    selectedTimeframe === timeframe
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {timeframe}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            {monitoredUsers.map((user) => (
              <div key={user.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-medium">{user.name.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{user.name}</h4>
                      <p className="text-sm text-gray-600">Age {user.age} • {user.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs rounded-full font-medium ${getStatusColor(user.status)}`}>
                      {user.status}
                    </span>
                    <span className={`px-2 py-1 text-xs rounded-full font-medium ${getRiskColor(user.risk)}`}>
                      {user.risk} risk
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Assessment</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskLevels}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  dataKey="value"
                >
                  {riskLevels.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {riskLevels.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-sm text-gray-600">{item.name}</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Health Monitoring and Fall Detection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Health Vitals Monitoring</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={healthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="time" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#f9fafb', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px' 
                  }} 
                />
                <Line type="monotone" dataKey="heartRate" stroke="#ef4444" strokeWidth={2} name="Heart Rate" />
                <Line type="monotone" dataKey="bloodPressure" stroke="#3b82f6" strokeWidth={2} name="Blood Pressure" />
                <Line type="monotone" dataKey="activity" stroke="#22c55e" strokeWidth={2} name="Activity Level" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Fall Detection Performance</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={fallDetectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="time" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#f9fafb', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px' 
                  }} 
                />
                <Area type="monotone" dataKey="alerts" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} name="Fall Alerts" />
                <Area type="monotone" dataKey="accuracy" stroke="#22c55e" fill="#22c55e" fillOpacity={0.3} name="Accuracy %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Emergency Response Network</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {emergencyContacts.map((contact) => (
            <div key={contact.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200 cursor-pointer">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${
                  contact.type === 'emergency' ? 'bg-red-100' :
                  contact.type === 'medical' ? 'bg-blue-100' : 'bg-green-100'
                }`}>
                  {contact.type === 'emergency' ? 
                    <AlertTriangle className={`w-5 h-5 text-red-600`} /> :
                    contact.type === 'medical' ?
                    <Heart className={`w-5 h-5 text-blue-600`} /> :
                    <Shield className={`w-5 h-5 text-green-600`} />
                  }
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{contact.name}</h4>
                  <p className="text-sm text-gray-600">{contact.phone}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-xl shadow-sm p-6 text-white">
        <h3 className="text-lg font-semibold mb-4">AI-Powered Safety Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 rounded-lg p-4">
            <h4 className="font-medium mb-2">Predictive Analysis</h4>
            <ul className="space-y-2 text-sm">
              <li>• Fall risk increased for 3 users</li>
              <li>• Health anomaly pattern detected</li>
              <li>• Optimal check-in frequency: 2x daily</li>
            </ul>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <h4 className="font-medium mb-2">Model Performance</h4>
            <ul className="space-y-2 text-sm">
              <li>• 97.3% fall detection accuracy</li>
              <li>• 1.2 minute average response time</li>
              <li>• 4% false positive rate</li>
            </ul>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <h4 className="font-medium mb-2">Recommendations</h4>
            <ul className="space-y-2 text-sm">
              <li>• Schedule wellness check for Mary J.</li>
              <li>• Update emergency contacts</li>
              <li>• Increase monitoring for high-risk users</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};