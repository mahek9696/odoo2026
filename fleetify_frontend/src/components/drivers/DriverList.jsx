import React, { useState } from "react";
import { Users, Plus, Edit, Trash2, Search } from "lucide-react";
import { getStatusColor } from "../../utils/formatters";

const DriverList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const drivers = [
    {
      id: 1,
      name: "John Doe",
      licenseNo: "DL-2020-12345",
      phone: "9876543210",
      email: "john@fleetflow.com",
      status: "active",
      vehicle: "MH-01-AB-1234",
      activeTrips: 2,
    },
    {
      id: 2,
      name: "Jane Smith",
      licenseNo: "DL-2019-54321",
      phone: "9876543211",
      email: "jane@fleetflow.com",
      status: "active",
      vehicle: "MH-02-CD-5678",
      activeTrips: 1,
    },
    {
      id: 3,
      name: "Mike Johnson",
      licenseNo: "DL-2018-11111",
      phone: "9876543212",
      email: "mike@fleetflow.com",
      status: "inactive",
      vehicle: "Unassigned",
      activeTrips: 0,
    },
    {
      id: 4,
      name: "Sarah Williams",
      licenseNo: "DL-2021-22222",
      phone: "9876543213",
      email: "sarah@fleetflow.com",
      status: "active",
      vehicle: "MH-04-GH-3456",
      activeTrips: 3,
    },
  ];

  const filteredDrivers = drivers.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.licenseNo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      selectedStatus === "all" || d.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Users size={28} className="text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-800">
            Driver Management
          </h1>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          <Plus size={20} />
          Add Driver
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search size={20} className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search drivers..."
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
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* Driver List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Name
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                License No
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Phone
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Email
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Vehicle
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Active Trips
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Status
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredDrivers.map((driver) => (
              <tr
                key={driver.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="py-4 px-6 font-medium text-gray-800">
                  {driver.name}
                </td>
                <td className="py-4 px-6 text-gray-600">{driver.licenseNo}</td>
                <td className="py-4 px-6 text-gray-600">{driver.phone}</td>
                <td className="py-4 px-6 text-gray-600">{driver.email}</td>
                <td className="py-4 px-6 text-sm text-gray-600">
                  {driver.vehicle}
                </td>
                <td className="py-4 px-6 text-sm">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-semibold">
                    {driver.activeTrips}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <span
                    className={`badge ${getStatusColor(driver.status)} text-xs`}
                  >
                    {driver.status}
                  </span>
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

export default DriverList;
