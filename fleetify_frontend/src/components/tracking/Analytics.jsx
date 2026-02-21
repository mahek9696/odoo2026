import React from "react";
import { BarChart3, TrendingUp, PieChart } from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart as RechartsPie,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Analytics = () => {
  // Trip data
  const tripData = [
    { day: "Mon", completed: 12, pending: 3, failed: 1 },
    { day: "Tue", completed: 15, pending: 2, failed: 0 },
    { day: "Wed", completed: 13, pending: 4, failed: 2 },
    { day: "Thu", completed: 18, pending: 1, failed: 0 },
    { day: "Fri", completed: 20, pending: 2, failed: 1 },
    { day: "Sat", completed: 14, pending: 3, failed: 1 },
    { day: "Sun", completed: 10, pending: 5, failed: 2 },
  ];

  // Fuel usage data
  const fuelData = [
    { vehicle: "Vehicle 1", usage: 45 },
    { vehicle: "Vehicle 2", usage: 38 },
    { vehicle: "Vehicle 3", usage: 52 },
    { vehicle: "Vehicle 4", usage: 35 },
    { vehicle: "Vehicle 5", usage: 48 },
  ];

  // Fleet status pie chart
  const fleetStatusData = [
    { name: "Active", value: 38, color: "#10b981" },
    { name: "Maintenance", value: 5, color: "#f59e0b" },
    { name: "Offline", value: 2, color: "#ef4444" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <BarChart3 size={28} className="text-blue-600" />
        <h1 className="text-3xl font-bold text-gray-800">
          Analytics & Reports
        </h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Trips (This Week)</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">103</p>
            </div>
            <TrendingUp size={32} className="text-green-600 opacity-30" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg Fuel Consumption</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">45 L</p>
            </div>
            <TrendingUp size={32} className="text-orange-600 opacity-30" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Success Rate</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">97%</p>
            </div>
            <TrendingUp size={32} className="text-blue-600 opacity-30" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trip Status Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Trip Status (Weekly)
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={tripData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="completed"
                stackId="a"
                fill="#10b981"
                name="Completed"
              />
              <Bar
                dataKey="pending"
                stackId="a"
                fill="#f59e0b"
                name="Pending"
              />
              <Bar dataKey="failed" stackId="a" fill="#ef4444" name="Failed" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Fleet Status Pie Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Fleet Status</h2>
          <ResponsiveContainer width="100%" height={300}>
            <RechartsPie data={fleetStatusData}>
              <Pie
                dataKey="value"
                nameKey="name"
                data={fleetStatusData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {fleetStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </RechartsPie>
          </ResponsiveContainer>
        </div>

        {/* Fuel Usage Chart */}
        <div className="bg-white rounded-lg shadow-md p-6 lg:col-span-2">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Fuel Consumption by Vehicle
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={fuelData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="vehicle" stroke="#6b7280" />
              <YAxis
                stroke="#6b7280"
                label={{ value: "Liters", angle: -90, position: "insideLeft" }}
              />
              <Tooltip />
              <Bar dataKey="usage" fill="#3b82f6" name="Fuel Usage (L)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
