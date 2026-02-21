import React, { useState } from "react";
import { Truck, Plus, Edit, Trash2, Search } from "lucide-react";
import { getStatusColor } from "../../utils/formatters";

const FleetList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const vehicles = [
    {
      id: 1,
      registrationNumber: "MH-01-AB-1234",
      model: "Tata 407",
      driver: "John Doe",
      status: "active",
      location: "Mumbai Warehouse",
      lastUpdate: "2 mins ago",
    },
    {
      id: 2,
      registrationNumber: "MH-02-CD-5678",
      model: "Ashok Leyland 3718",
      driver: "Jane Smith",
      status: "active",
      location: "On Route - Mumbai to Pune",
      lastUpdate: "5 mins ago",
    },
    {
      id: 3,
      registrationNumber: "MH-03-EF-9012",
      model: "Force Traveller",
      driver: "Mike Johnson",
      status: "maintenance",
      location: "Service Center",
      lastUpdate: "1 hour ago",
    },
    {
      id: 4,
      registrationNumber: "MH-04-GH-3456",
      model: "Eicher Pro 1055S",
      driver: "Unassigned",
      status: "inactive",
      location: "Depot",
      lastUpdate: "2 days ago",
    },
  ];

  const filteredVehicles = vehicles.filter((v) => {
    const matchesSearch =
      v.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      selectedStatus === "all" || v.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Truck size={28} className="text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-800">Fleet Management</h1>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          <Plus size={20} />
          Add Vehicle
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search size={20} className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search by registration or model..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="maintenance">Maintenance</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* Vehicle List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Registration
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Model
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Driver
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Location
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Status
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Last Update
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredVehicles.map((vehicle) => (
              <tr
                key={vehicle.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="py-4 px-6 font-medium text-gray-800">
                  {vehicle.registrationNumber}
                </td>
                <td className="py-4 px-6 text-gray-600">{vehicle.model}</td>
                <td className="py-4 px-6 text-gray-600">{vehicle.driver}</td>
                <td className="py-4 px-6 text-sm text-gray-600">
                  {vehicle.location}
                </td>
                <td className="py-4 px-6">
                  <span
                    className={`badge ${getStatusColor(vehicle.status)} text-xs`}
                  >
                    {vehicle.status}
                  </span>
                </td>
                <td className="py-4 px-6 text-sm text-gray-600">
                  {vehicle.lastUpdate}
                </td>
                <td className="py-4 px-6">
                  <div className="flex gap-2">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded transition">
                      <Edit size={18} />
                    </button>
                    <button className="p-2 text-red-600 hover:bg-red-50 rounded transition">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FleetList;
