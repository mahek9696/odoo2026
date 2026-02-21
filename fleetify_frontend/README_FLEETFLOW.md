# FleetFlow Frontend

A modern, responsive fleet and logistics management system built with React.

## Features

- 🚛 **Fleet Management** - Track and manage all vehicles
- 📍 **Real-time Tracking** - GPS tracking with live map integration
- 📦 **Trip Management** - Create, update and monitor delivery trips
- 👥 **Driver Management** - Manage drivers and assignments
- 📊 **Analytics & Reports** - Comprehensive dashboard with charts and metrics
- 🔐 **Authentication** - Secure login and role-based access
- 📱 **Responsive Design** - Works on mobile, tablet, and desktop

## Tech Stack

- **React 19** - UI Framework
- **React Router v6** - Routing
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **Lucide Icons** - Icon library
- **React Hook Form** - Form management

## Installation

```bash
npm install
```

## Running the Project

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

**Demo Credentials:**

- Email: `admin@fleetflow.com`
- Password: `password123`

## Project Structure

```
src/
├── components/
│   ├── auth/              # Authentication components
│   ├── dashboard/         # Dashboard components
│   ├── drivers/           # Driver management
│   ├── fleet/             # Fleet management
│   ├── shared/            # Layout components
│   ├── tracking/          # Tracking & Analytics
│   └── trips/             # Trip management
├── context/               # React Context (Auth)
├── hooks/                 # Custom hooks
├── pages/                 # Page components
├── services/              # API services
├── styles/                # Global styles
└── utils/                 # Utility functions
```

## Pages

- **Dashboard** (`/`) - Overview of fleet status and recent activity
- **Fleet** (`/fleet`) - Vehicle management and status
- **Tracking** (`/tracking`) - Real-time vehicle tracking
- **Trips** (`/trips`) - Trip management and history
- **Drivers** (`/drivers`) - Driver records and assignments
- **Analytics** (`/analytics`) - Reports and insights
- **Settings** (`/settings`) - User settings

## API Integration

The app is designed to connect with a backend API. Update the `API_BASE_URL` in `src/services/api.js`:

```javascript
const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api";
```

## Building for Production

```bash
npm run build
```

## Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://your-api-endpoint.com/api
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for any purpose.
