import React from 'react';
import { Droplets, Wind, Thermometer, Eye } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';

export const EnvironmentalModule: React.FC = () => {
  // Mock data for environmental monitoring
  const waterQualityData = [
    { time: '00:00', ph: 7.2, turbidity: 2.1, oxygen: 8.5, temperature: 18 },
    { time: '04:00', ph: 7.1, turbidity: 2.3, oxygen: 8.2, temperature: 17 },
    { time: '08:00', ph: 7.0, turbidity: 2.8, oxygen: 7.8, temperature: 19 },
    { time: '12:00', ph: 6.9, turbidity: 3.1, oxygen: 7.5, temperature: 22 },
    { time: '16:00', ph: 7.1, turbidity: 2.9, oxygen: 7.9, temperature: 21 },
    { time: '20:00', ph: 7.2, turbidity: 2.4, oxygen: 8.1, temperature: 19 },
  ];

  const airQualityData = [
    { location: 'Station A', pm25: 18, pm10: 25, no2: 12, co: 0.8 },
    { location: 'Station B', pm25: 22, pm10: 31, no2: 15, co: 1.2 },
    { location: 'Station C', pm25: 15, pm10: 20, no2: 8, co: 0.6 },
    { location: 'Station D', pm25: 28, pm10: 38, no2: 18, co: 1.5 },
  ];

  const microplasticData = [
    { time: '00:00', particles: 2.1 },
    { time: '04:00', particles: 1.8 },
    { time: '08:00', particles: 2.5 },
    { time: '12:00', particles: 3.2 },
    { time: '16:00', particles: 2.9 },
    { time: '20:00', particles: 2.3 },
  ];

  const stations = [
    { id: 1, name: 'Water Station WS-01', type: 'water', status: 'optimal', location: 'River Delta' },
    { id: 2, name: 'Air Station AS-01', type: 'air', status: 'good', location: 'Urban Center' },
    { id: 3, name: 'Water Station WS-15', type: 'water', status: 'attention', location: 'Industrial Zone' },
    { id: 4, name: 'Air Station AS-02', type: 'air', status: 'optimal', location: 'Residential Area' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Environmental Monitoring</h2>
        <p className="text-gray-600">Real-time environmental sensing and microplastic detection</p>
      </div>

      {/* Quick Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Droplets className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Water Stations</p>
              <p className="text-2xl font-bold text-gray-900">8</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Wind className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Air Quality Index</p>
              <p className="text-2xl font-bold text-gray-900">42</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Thermometer className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg. Temperature</p>
              <p className="text-2xl font-bold text-gray-900">19°C</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Eye className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Microplastic μg/L</p>
              <p className="text-2xl font-bold text-gray-900">2.4</p>
            </div>
          </div>
        </div>
      </div>

      {/* Monitoring Stations */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Monitoring Stations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stations.map((station) => (
            <div key={station.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-lg ${
                  station.type === 'water' ? 'bg-blue-100' : 'bg-green-100'
                }`}>
                  {station.type === 'water' ? 
                    <Droplets className={`w-4 h-4 ${station.type === 'water' ? 'text-blue-600' : 'text-green-600'}`} /> :
                    <Wind className={`w-4 h-4 ${station.type === 'water' ? 'text-blue-600' : 'text-green-600'}`} />
                  }
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  station.status === 'optimal' ? 'bg-green-100 text-green-800' :
                  station.status === 'good' ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {station.status}
                </span>
              </div>
              <h4 className="font-medium text-gray-900 text-sm">{station.name}</h4>
              <p className="text-xs text-gray-600 mt-1">{station.location}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Water Quality Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Water Quality Trends</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={waterQualityData}>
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
                <Line type="monotone" dataKey="ph" stroke="#3b82f6" strokeWidth={2} name="pH" />
                <Line type="monotone" dataKey="oxygen" stroke="#10b981" strokeWidth={2} name="Dissolved Oxygen" />
                <Line type="monotone" dataKey="turbidity" stroke="#f59e0b" strokeWidth={2} name="Turbidity" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Air Quality by Station</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={airQualityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="location" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#f9fafb', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px' 
                  }} 
                />
                <Bar dataKey="pm25" fill="#ef4444" radius={[2, 2, 0, 0]} name="PM2.5" />
                <Bar dataKey="pm10" fill="#f97316" radius={[2, 2, 0, 0]} name="PM10" />
                <Bar dataKey="no2" fill="#eab308" radius={[2, 2, 0, 0]} name="NO2" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Microplastic Detection */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Microplastic Detection (AI-Powered)</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={microplasticData}>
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
                  <Area 
                    type="monotone" 
                    dataKey="particles" 
                    stroke="#8b5cf6" 
                    fill="#8b5cf6" 
                    fillOpacity={0.3}
                    name="Particles/L"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="space-y-6">
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="font-medium text-purple-900 mb-2">AI Detection Status</h4>
              <p className="text-sm text-purple-700">Computer vision models actively scanning water samples</p>
              <div className="mt-3 flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-purple-600">Processing 247 images/minute</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-600">Detection Accuracy</span>
                <span className="font-semibold text-gray-900">94.7%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-600">Samples Analyzed Today</span>
                <span className="font-semibold text-gray-900">1,247</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-600">Average Particle Size</span>
                <span className="font-semibold text-gray-900">0.15 μm</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Environmental Alerts */}
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl shadow-sm p-6 text-white">
        <h3 className="text-lg font-semibold mb-4">Environmental Insights & Alerts</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 rounded-lg p-4">
            <h4 className="font-medium mb-2">Current Status</h4>
            <ul className="space-y-2 text-sm">
              <li>• All water stations operational</li>
              <li>• Air quality within safe limits</li>
              <li>• Microplastic levels stable</li>
            </ul>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <h4 className="font-medium mb-2">AI Predictions</h4>
            <ul className="space-y-2 text-sm">
              <li>• 8% increase in particulates expected</li>
              <li>• Weather pattern change detected</li>
              <li>• Optimal cleanup window: 3 days</li>
            </ul>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <h4 className="font-medium mb-2">Recommendations</h4>
            <ul className="space-y-2 text-sm">
              <li>• Increase monitoring frequency</li>
              <li>• Deploy additional sensors</li>
              <li>• Schedule maintenance for WS-15</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};