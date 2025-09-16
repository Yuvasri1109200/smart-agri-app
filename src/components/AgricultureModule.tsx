import React, { useState } from 'react';
import { Sprout, Droplets, Thermometer, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, PieChart, Pie, Cell } from 'recharts';

export const AgricultureModule: React.FC = () => {
  const [selectedField, setSelectedField] = useState('field-247');

  // Mock data for agriculture monitoring
  const npkData = [
    { name: 'Nitrogen', value: 78, optimal: 80, color: '#22c55e' },
    { name: 'Phosphorus', value: 65, optimal: 70, color: '#3b82f6' },
    { name: 'Potassium', value: 82, optimal: 75, color: '#f59e0b' },
  ];

  const soilData = [
    { field: 'Field 245', moisture: 68, temp: 22, ph: 6.8 },
    { field: 'Field 246', moisture: 72, temp: 24, ph: 6.5 },
    { field: 'Field 247', moisture: 45, temp: 26, ph: 7.1 },
    { field: 'Field 248', moisture: 81, temp: 23, ph: 6.9 },
    { field: 'Field 249', moisture: 59, temp: 25, ph: 6.7 },
  ];

  const cropHealthData = [
    { name: 'Healthy', value: 78, color: '#22c55e' },
    { name: 'Attention', value: 18, color: '#f59e0b' },
    { name: 'Critical', value: 4, color: '#ef4444' },
  ];

  const fields = [
    { id: 'field-245', name: 'Field #245', status: 'optimal', area: '2.4 ha', crop: 'Wheat' },
    { id: 'field-246', name: 'Field #246', status: 'optimal', area: '3.1 ha', crop: 'Corn' },
    { id: 'field-247', name: 'Field #247', status: 'attention', area: '1.8 ha', crop: 'Soybeans' },
    { id: 'field-248', name: 'Field #248', status: 'optimal', area: '2.9 ha', crop: 'Rice' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Agriculture Monitoring</h2>
        <p className="text-gray-600">Precision farming with AI-driven insights and automation</p>
      </div>

      {/* Quick Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Sprout className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active Fields</p>
              <p className="text-2xl font-bold text-gray-900">12</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Droplets className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg. Moisture</p>
              <p className="text-2xl font-bold text-gray-900">65%</p>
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
              <p className="text-2xl font-bold text-gray-900">24°C</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Activity className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">AI Predictions</p>
              <p className="text-2xl font-bold text-gray-900">247</p>
            </div>
          </div>
        </div>
      </div>

      {/* Field Selection and NPK Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Field Selection</h3>
          <div className="space-y-3">
            {fields.map((field) => (
              <div
                key={field.id}
                onClick={() => setSelectedField(field.id)}
                className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                  selectedField === field.id
                    ? 'border-blue-200 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{field.name}</h4>
                    <p className="text-sm text-gray-600">{field.crop} • {field.area}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    field.status === 'optimal'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {field.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">NPK Analysis</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={npkData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#f9fafb', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px' 
                  }} 
                />
                <Bar dataKey="value" fill="#22c55e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="optimal" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Soil Conditions and Crop Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Soil Conditions by Field</h3>
          <div className="space-y-4">
            {soilData.map((field, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{field.field}</h4>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">
                      <Droplets className="w-4 h-4 inline mr-1" />
                      {field.moisture}%
                    </span>
                    <span className="text-sm text-gray-600">
                      <Thermometer className="w-4 h-4 inline mr-1" />
                      {field.temp}°C
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex-1 bg-gray-200 rounded-full h-2 mr-4">
                    <div 
                      className={`h-2 rounded-full ${
                        field.moisture < 50 ? 'bg-red-500' : 
                        field.moisture < 70 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${field.moisture}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600">pH {field.ph}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Overall Crop Health</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={cropHealthData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  dataKey="value"
                >
                  {cropHealthData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-6 mt-4">
            {cropHealthData.map((item) => (
              <div key={item.name} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="text-sm text-gray-600">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-sm p-6 text-white">
        <h3 className="text-lg font-semibold mb-4">AI-Powered Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 rounded-lg p-4">
            <h4 className="font-medium mb-2">Immediate Actions</h4>
            <ul className="space-y-2 text-sm">
              <li>• Activate irrigation for Field #247</li>
              <li>• Apply nitrogen fertilizer to Field #245</li>
              <li>• Monitor pH levels in Field #246</li>
            </ul>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <h4 className="font-medium mb-2">Weekly Forecast</h4>
            <ul className="space-y-2 text-sm">
              <li>• 15% rainfall probability</li>
              <li>• Optimal planting window opens</li>
              <li>• Pest risk level: Low</li>
            </ul>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <h4 className="font-medium mb-2">Yield Prediction</h4>
            <ul className="space-y-2 text-sm">
              <li>• 12% increase expected this season</li>
              <li>• Water usage optimized by 18%</li>
              <li>• Harvest ready in 45 days</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};