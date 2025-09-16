import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export const SystemOverview: React.FC = () => {
  // Mock data for agricultural system performance
  const performanceData = [
    { time: '00:00', soilMoisture: 65, temperature: 22, humidity: 58 },
    { time: '04:00', soilMoisture: 62, temperature: 18, humidity: 62 },
    { time: '08:00', soilMoisture: 58, temperature: 25, humidity: 55 },
    { time: '12:00', soilMoisture: 52, temperature: 28, humidity: 48 },
    { time: '16:00', soilMoisture: 48, temperature: 26, humidity: 52 },
    { time: '20:00', soilMoisture: 55, temperature: 23, humidity: 55 },
  ];

  const cropData = [
    { time: '00:00', wheat: 245, corn: 156, soybeans: 89 },
    { time: '04:00', wheat: 238, corn: 162, soybeans: 92 },
    { time: '08:00', wheat: 265, corn: 178, soybeans: 95 },
    { time: '12:00', wheat: 272, corn: 185, soybeans: 98 },
    { time: '16:00', wheat: 258, corn: 172, soybeans: 94 },
    { time: '20:00', wheat: 248, corn: 168, soybeans: 91 },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Environmental Conditions</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="time" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#f9fafb', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }} 
              />
              <Line type="monotone" dataKey="soilMoisture" stroke="#059669" strokeWidth={2} dot={{ r: 4 }} name="Soil Moisture %" />
              <Line type="monotone" dataKey="temperature" stroke="#dc2626" strokeWidth={2} dot={{ r: 4 }} name="Temperature °C" />
              <Line type="monotone" dataKey="humidity" stroke="#2563eb" strokeWidth={2} dot={{ r: 4 }} name="Humidity %" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center space-x-6 mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-emerald-600 rounded-full"></div>
            <span className="text-sm text-gray-600">Soil Moisture</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-600 rounded-full"></div>
            <span className="text-sm text-gray-600">Temperature</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
            <span className="text-sm text-gray-600">Humidity</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Crop Monitoring by Field</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={cropData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="time" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#f9fafb', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }} 
              />
              <Area type="monotone" dataKey="soybeans" stackId="1" stroke="#fbbf24" fill="#fbbf24" fillOpacity={0.3} />
              <Area type="monotone" dataKey="corn" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} />
              <Area type="monotone" dataKey="wheat" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center space-x-6 mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Wheat Fields</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Corn Fields</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <span className="text-sm text-gray-600">Soybean Fields</span>
          </div>
        </div>
      </div>
    </div>
  );
};