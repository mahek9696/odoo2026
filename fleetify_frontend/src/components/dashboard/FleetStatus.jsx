import React from "react";
import { Truck, AlertCircle, CheckCircle, Clock } from "lucide-react";
import { formatDateTime } from "../../utils/formatters";

const FleetStatus = () => {
  const fleetData = {
    total: 45,
    active: 38,
    maintenance: 5,
    offline: 2,
  };

  const statusItems = [
    {
      label: "Active",
      value: fleetData.active,
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      label: "Maintenance",
      value: fleetData.maintenance,
      icon: Clock,
      color: "text-yellow-600",
    },
    {
      label: "Offline",
      value: fleetData.offline,
      icon: AlertCircle,
      color: "text-red-600",
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-6">
        <Truck size={24} className="text-blue-600" />
        <h2 className="text-xl font-bold text-gray-800">Fleet Status</h2>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {statusItems.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="text-center">
              <Icon size={28} className={`${item.color} mx-auto mb-2`} />
              <p className="text-2xl font-bold text-gray-800">{item.value}</p>
              <p className="text-sm text-gray-600">{item.label}</p>
            </div>
          );
        })}
      </div>

      <div className="border-t pt-4">
        <p className="text-sm text-gray-600">
          Last updated: {formatDateTime(new Date())}
        </p>
      </div>
    </div>
  );
};

export default FleetStatus;
