# RoadSense Dashboard

Interactive web dashboard for the RoadSense intelligent road analysis system.

## Features

- 📊 **Real-time Statistics Dashboard** - KPI cards and charts showing defect analytics
- 🗺️ **Interactive Map** - Leaflet-based map with defect markers, clustering, and filtering
- 📋 **Priority List** - Sortable table of road segments ranked by repair priority
- 📤 **Video Upload** - Drag-and-drop interface for uploading dashcam videos
- 📄 **Export & Reports** - Generate GeoJSON, Shapefile, and MBTiles exports
- ⚙️ **Settings** - Customize map preferences and application behavior

## Technology Stack

- **React 18** with TypeScript
- **Vite** for fast development and optimized builds
- **Material-UI (MUI)** for UI components
- **Leaflet** for interactive maps
- **Chart.js** for data visualization
- **React Query** for server state management
- **Axios** for API communication

## Prerequisites

- Node.js 18 or higher
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Update `.env` with your API endpoints:
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_EXPORT_SIG_URL=http://localhost:3003
VITE_PRIORITY_URL=http://localhost:3004
VITE_MAP_CENTER_LAT=33.5731
VITE_MAP_CENTER_LNG=-7.5898
VITE_MAP_DEFAULT_ZOOM=12
```

## Development

Start development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Building

Create production build:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Docker

Build Docker image:
```bash
docker build -t roadsense-dashboard .
```

Run container:
```bash
docker run -p 80:80 roadsense-dashboard
```

## Testing

Run tests:
```bash
npm test
```

Run tests with coverage:
```bash
npm run test:coverage
```

## Code Quality

Lint code:
```bash
npm run lint
```

Format code:
```bash
npm run format
```

## Project Structure

```
dashboard/
├── src/
│   ├── components/        # Reusable React components
│   │   ├── dashboard/     # Dashboard-specific components
│   │   ├── map/           # Map-related components
│   │   └── Layout.tsx     # Main layout component
│   ├── pages/             # Page components (routes)
│   │   ├── Dashboard.tsx
│   │   ├── MapView.tsx
│   │   ├── PriorityList.tsx
│   │   ├── VideoUpload.tsx
│   │   ├── Reports.tsx
│   │   └── Settings.tsx
│   ├── hooks/             # Custom React hooks
│   │   ├── useAPI.ts      # API query hooks
│   │   └── useFilters.ts  # Filter management hook
│   ├── services/          # API service layer
│   │   └── api.ts         # Axios API clients
│   ├── types/             # TypeScript type definitions
│   │   └── index.ts
│   ├── config/            # Configuration constants
│   │   └── index.ts
│   ├── App.tsx            # Main application component
│   ├── main.tsx           # Application entry point
│   └── index.css          # Global styles
├── public/                # Static assets
├── Dockerfile             # Docker configuration
├── nginx.conf             # Nginx configuration for production
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite configuration
└── README.md              # This file
```

## API Integration

The dashboard consumes the following backend APIs:

### Dashboard Statistics
- `GET /dashboard/stats` - Fetch KPI metrics and chart data

### Defects
- `GET /dashboard/defects?filters` - Fetch defects with optional filters

### Priority
- `GET /priority/list?limit&offset&region` - Fetch prioritized road segments
- `GET /priority/segment/:id` - Get segment details
- `POST /priority/recalculate` - Trigger priority recalculation
- `GET /priority/intervention-plan?budget` - Get intervention plan

### Export
- `GET /export/map?format=geojson` - Export as GeoJSON
- `GET /export/map?format=shapefile` - Export as Shapefile (ZIP)
- `GET /export/mbtiles?zoom_min&zoom_max` - Export as MBTiles

### Video Upload
- `POST /video/upload` - Upload video file (multipart/form-data)

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| VITE_API_BASE_URL | Main backend API URL | http://localhost:5000/api |
| VITE_EXPORT_SIG_URL | Export service URL | http://localhost:3003 |
| VITE_PRIORITY_URL | Priority service URL | http://localhost:3004 |
| VITE_MAP_CENTER_LAT | Default map center latitude | 33.5731 |
| VITE_MAP_CENTER_LNG | Default map center longitude | -7.5898 |
| VITE_MAP_DEFAULT_ZOOM | Default map zoom level | 12 |

## Features In Detail

### Interactive Map
- Real-time defect visualization with color-coded severity markers
- Marker clustering for high-density areas
- Click markers to view defect details (type, severity, confidence, date)
- Filter by defect type (cracks, potholes, other)
- Filter by severity level (low, medium, high, critical)
- Date range filtering

### Dashboard Analytics
- Total defects detected
- Critical defects count
- Road segments analyzed
- Completion percentage
- Defects by type (bar chart)
- Severity distribution (pie chart)
- Detection timeline (line chart)
- Defects by region (horizontal bar chart)

### Priority List
- Sortable table by rank, segment name, defect count, priority score
- Pagination (25/50/100 items per page)
- Export to CSV
- Recalculate priorities on demand
- Color-coded critical defect indicators

### Video Upload
- Drag-and-drop interface
- Multiple file upload support
- Real-time upload progress tracking
- File validation (MP4, AVI formats, max 2GB)
- Upload history with status indicators

### Export & Reports
- GeoJSON export for web mapping
- Shapefile export for GIS software (QGIS, ArcGIS)
- MBTiles export for offline/mobile use
- Date range filtering for reports

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Part of the RoadSense Project - Intelligent Road Analysis System

## Contributors

Frontend Development Team - RoadSense Project
