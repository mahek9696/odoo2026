import React, { useState } from "react";
import { Package, Plus, Edit, Filter, Search } from "lucide-react";
import { formatDate, getStatusColor } from "../../utils/formatters";

const TripList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const trips = [
    {
      id: 1,
      tripNo: "TRP-001",
      vehicle: "MH-01-AB-1234",
      driver: "John Doe",
      pickup: "Warehouse A, Mumbai",
      delivery: "Store B, Pune",
      distance: "150 km",
      status: "completed",
      date: new Date(Date.now() - 86400000),
    },
    {
      id: 2,
      tripNo: "TRP-002",
      vehicle: "MH-02-CD-5678",
      driver: "Jane Smith",
      pickup: "Store C, Pune",
      delivery: "Customer D, Nashik",
      distance: "120 km",
      status: "in-transit",
      date: new Date(),
    },
    {
      id: 3,
      tripNo: "TRP-003",
      vehicle: "MH-03-EF-9012",
      driver: "Mike Johnson",
      pickup: "Factory E, Aurangabad",
      delivery: "Warehouse F, Mumbai",
      distance: "340 km",
      status: "pending",
      date: new Date(),
    },
    {
      id: 4,
      tripNo: "TRP-004",
      vehicle: "MH-04-GH-3456",
      driver: "Sarah Williams",
      pickup: "Depot, Mumbai",
      delivery: "Customer G, Nagpur",
      distance: "850 km",
      status: "failed",
      date: new Date(Date.now() - 172800000),
    },
  ];

  const filteredTrips = trips.filter((t) => {
    const matchesSearch =
      t.tripNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.vehicle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      selectedStatus === "all" || t.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Package size={28} className="text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-800">Trip Management</h1>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          <Plus size={20} />
          New Trip
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search size={20} className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search trips..."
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
          <option value="pending">Pending</option>
          <option value="in-transit">In Transit</option>
          <option value="completed">Completed</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      {/* Trip List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Trip ID
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Vehicle
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Driver
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Pickup
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Delivery
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Distance
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Status
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Date
              </th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredTrips.map((trip) => (
              <tr
                key={trip.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="py-4 px-6 font-medium text-gray-800">
                  {trip.tripNo}
                </td>
                <td className="py-4 px-6 text-gray-600">{trip.vehicle}</td>
                <td className="py-4 px-6 text-gray-600">{trip.driver}</td>
                <td className="py-4 px-6 text-sm text-gray-600">
                  {trip.pickup}
                </td>
                <td className="py-4 px-6 text-sm text-gray-600">
                  {trip.delivery}
                </td>
                <td className="py-4 px-6 text-sm text-gray-600">
                  {trip.distance}
                </td>
                <td className="py-4 px-6">
                  <span
                    className={`badge ${getStatusColor(trip.status)} text-xs`}
                  >
                    {trip.status}
                  </span>
                </td>
                <td className="py-4 px-6 text-sm text-gray-600">
                  {formatDate(trip.date)}
                </td>
                <td className="py-4 px-6">
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded transition">
                    <Edit size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TripList;
