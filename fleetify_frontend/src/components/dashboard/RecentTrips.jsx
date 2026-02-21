import React from "react";
import { Package, MapPin, Calendar } from "lucide-react";
import { formatDate, formatTime, getStatusColor } from "../../utils/formatters";

const RecentTrips = () => {
  const trips = [
    {
      id: 1,
      tripNo: "TRP-001",
      vehicle: "MH-01-AB-1234",
      driver: "John Doe",
      pickup: "Warehouse A",
      delivery: "Store B",
      status: "completed",
      date: new Date(Date.now() - 86400000),
    },
    {
      id: 2,
      tripNo: "TRP-002",
      vehicle: "MH-02-CD-5678",
      driver: "Jane Smith",
      pickup: "Store C",
      delivery: "Customer D",
      status: "in-transit",
      date: new Date(),
    },
    {
      id: 3,
      tripNo: "TRP-003",
      vehicle: "MH-03-EF-9012",
      driver: "Mike Johnson",
      pickup: "Factory E",
      delivery: "Warehouse F",
      status: "pending",
      date: new Date(),
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-6">
        <Package size={24} className="text-blue-600" />
        <h2 className="text-xl font-bold text-gray-800">Recent Trips</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">
                Trip ID
              </th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">
                Vehicle
              </th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">
                Driver
              </th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">
                Route
              </th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">
                Status
              </th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">
                Date
              </th>
            </tr>
          </thead>
          <tbody>
            {trips.map((trip) => (
              <tr
                key={trip.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="py-3 px-4 text-sm font-medium text-gray-800">
                  {trip.tripNo}
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">
                  {trip.vehicle}
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">
                  {trip.driver}
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <MapPin size={14} className="text-gray-400" />
                    {trip.pickup} → {trip.delivery}
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`badge ${getStatusColor(trip.status)} text-xs`}
                  >
                    {trip.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} className="text-gray-400" />
                    {formatDate(trip.date)}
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

export default RecentTrips;
