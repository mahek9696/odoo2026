// Mock data utilities for development without backend

export const mockData = {
  vehicles: [
    {
      id: 1,
      registrationNumber: "MH-01-AB-1234",
      model: "Tata 407",
      driver: "John Doe",
      status: "active",
      location: "Mumbai Warehouse",
      lat: 19.0885,
      lng: 72.868,
      fuel: 75,
      speed: 0,
    },
    {
      id: 2,
      registrationNumber: "MH-02-CD-5678",
      model: "Ashok Leyland 3718",
      driver: "Jane Smith",
      status: "active",
      location: "On Route - Mumbai to Pune",
      lat: 18.8245,
      lng: 73.1938,
      fuel: 85,
      speed: 65,
    },
  ],
  trips: [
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
  ],
  drivers: [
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
  ],
};
