import React, { useState, useEffect } from "react";
import StatCard from "../components/dashboard/StatCard";
import FleetStatus from "../components/dashboard/FleetStatus";
import RecentTrips from "../components/dashboard/RecentTrips";
import { Activity, Package, Users, Truck } from "lucide-react";

const Dashboard = () => {
  const [stats, setStats] = useState({
    activeVehicles: 38,
    activeTrips: 12,
    totalDrivers: 24,
    completedToday: 18,
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Welcome back! Here's your fleet overview.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Active Vehicles"
          value={stats.activeVehicles}
          icon={Truck}
          trend={+5}
          color="blue"
        />
        <StatCard
          label="Active Trips"
          value={stats.activeTrips}
          icon={Package}
          trend={+12}
          color="green"
        />
        <StatCard
          label="Total Drivers"
          value={stats.totalDrivers}
          icon={Users}
          trend={-2}
          color="purple"
        />
        <StatCard
          label="Completed Today"
          value={stats.completedToday}
          icon={Activity}
          trend={+8}
          color="orange"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fleet Status - spans 1 column */}
        <div className="lg:col-span-1">
          <FleetStatus />
        </div>

        {/* Recent Trips - spans 2 columns */}
        <div className="lg:col-span-2">
          <RecentTrips />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
