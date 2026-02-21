import React from "react";
import { MapPin, Phone, Fuel, Gauge } from "lucide-react";

const TrackingMap = () => {
  const vehicles = [
    {
      id: 1,
      registrationNumber: "MH-01-AB-1234",
      driver: "John Doe",
      location: "Mumbai - Pune Highway",
      lat: 18.8245,
      lng: 73.1938,
      speed: 65,
      fuel: 75,
      status: "active",
    },
    {
      id: 2,
      registrationNumber: "MH-02-CD-5678",
      driver: "Jane Smith",
      location: "Pune City",
      lat: 18.5204,
      lng: 73.8567,
      speed: 40,
      fuel: 85,
      status: "active",
    },
    {
      id: 3,
      registrationNumber: "MH-03-EF-9012",
      driver: "Mike Johnson",
      location: "Service Center",
      lat: 19.1136,
      lng: 72.8697,
      speed: 0,
      fuel: 50,
      status: "maintenance",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <MapPin size={28} className="text-blue-600" />
        <h1 className="text-3xl font-bold text-gray-800">Real-time Tracking</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Placeholder */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md overflow-hidden h-96 flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="text-center">
              <MapPin size={64} className="text-blue-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg font-semibold">
                Map Integration
              </p>
              <p className="text-gray-400 text-sm mt-2">
                (Google Maps / Mapbox integration)
              </p>
              <div className="mt-6 text-sm text-gray-600">
                <p>📍 {vehicles.length} vehicles tracked</p>
              </div>
            </div>
          </div>
        </div>

        {/* Vehicles List */}
        <div className="bg-white rounded-lg shadow-md p-6 max-h-96 overflow-y-auto">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Active Vehicles
          </h2>
          <div className="space-y-4">
            {vehicles.map((vehicle) => (
              <div
                key={vehicle.id}
                className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-semibold text-gray-800">
                      {vehicle.registrationNumber}
                    </p>
                    <p className="text-sm text-gray-600">{vehicle.driver}</p>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-semibold ${
                      vehicle.status === "active"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {vehicle.status}
                  </span>
                </div>

                <div className="text-xs text-gray-600 space-y-2">
                  <p className="flex items-center gap-2">
                    <MapPin size={14} />
                    {vehicle.location}
                  </p>
                  <p className="flex items-center gap-2">
                    <Gauge size={14} />
                    Speed: {vehicle.speed} km/h
                  </p>
                  <p className="flex items-center gap-2">
                    <Fuel size={14} />
                    Fuel: {vehicle.fuel}%
                  </p>
                </div>

                <button className="w-full mt-3 bg-blue-50 text-blue-600 px-3 py-2 rounded text-sm font-semibold hover:bg-blue-100 transition">
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackingMap;
