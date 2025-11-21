# RoadSense - Intelligent Road Analysis System

**Frontend Developer Implementation** - Complete microservices architecture for road defect detection, analysis, and prioritization.

## 🎯 Project Overview

RoadSense is an intelligent system for automatic road analysis using embedded videos (dashcam/drone footage) to identify cracks, potholes, and other road defects. The system provides real-time visualization, priority-based maintenance planning, and comprehensive GIS export capabilities.

### Key Features

- 📊 **Interactive Dashboard** - Real-time KPIs, charts, and statistics
- 🗺️ **Map Visualization** - Leaflet-based map with clustering and filtering
- 📋 **Priority Management** - AI-driven road segment prioritization
- 📤 **Video Upload** - Drag-and-drop interface for video processing
- 🌍 **GIS Export** - GeoJSON, Shapefile, MBTiles support
- 📈 **Analytics & Reports** - Comprehensive data visualization

## 🏗️ Architecture

```
RoadSense-MS/
├── dashboard/           # React + TypeScript frontend
├── export-sig/          # NestJS export & GIS service
├── priorisation/        # NestJS priority calculation service
├── docker-compose.yml   # Complete stack orchestration
└── init-db.sql          # Database initialization
```

### Technology Stack

**Frontend:**
- React 18 with TypeScript
- Vite for build tooling
- Material-UI for components
- Leaflet for mapping
- Chart.js for visualizations
- React Query for state management

**Backend Services:**
- NestJS framework
- TypeORM for database
- PostgreSQL with PostGIS
- GDAL for geospatial operations
- GeoServer for WMS/WFS

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Docker & Docker Compose
- PostgreSQL 14+ (if running locally)

### Installation

1. **Clone and navigate to project:**
```bash
cd RoadSense-MS
```

2. **Start all services with Docker Compose:**
```bash
docker-compose up -d
```

This will start:
- PostgreSQL with PostGIS (port 5432)
- Dashboard (port 80)
- ExportSIG Service (port 3003)
- Priorisation Service (port 3004)
- GeoServer (port 8080)

3. **Access the dashboard:**
```
http://localhost
```

### Manual Installation (Development)

#### Dashboard
```bash
cd dashboard
npm install
cp .env.example .env
npm run dev
# Runs on http://localhost:3000
```

#### ExportSIG Service
```bash
cd export-sig
npm install
cp .env.example .env
npm run start:dev
# Runs on http://localhost:3003
```

#### Priorisation Service
```bash
cd priorisation
npm install
cp .env.example .env
npm run start:dev
# Runs on http://localhost:3004
```

## 📦 Services

### 1. Dashboard (Frontend)

**Port:** 80 (production) / 3000 (development)

Interactive web dashboard for visualizing and managing road defects.

**Features:**
- Real-time defect map with clustering
- Statistical dashboard with Chart.js
- Priority list with sorting/filtering
- Video upload interface
- Export and report generation

**Tech:** React, TypeScript, Vite, Material-UI, Leaflet

[Full Documentation](./dashboard/README.md)

### 2. ExportSIG Service (Backend)

**Port:** 3003

GIS export and spatial data service.

**Features:**
- GeoJSON export with filtering
- Shapefile generation (ZIP)
- MBTiles creation
- WMS/WFS proxy to GeoServer

**Tech:** NestJS, TypeORM, GDAL, PostGIS

[Full Documentation](./export-sig/README.md)

### 3. Priorisation Service (Backend)

**Port:** 3004

Priority calculation and intervention planning.

**Features:**
- Multi-factor priority algorithm
- Automated ranking system
- Cost estimation
- Intervention plan generation
- Scheduled recalculation

**Tech:** NestJS, TypeORM, PostgreSQL

[Full Documentation](./priorisation/README.md)

## 🗄️ Database Schema

The system uses PostgreSQL with PostGIS extension:

### Tables

**road_segments** - Road geometry and metadata
- `id`, `geometry` (LineString), `segment_name`, `traffic_importance`, `length_meters`, `region`

**defects** - Detected road defects
- `id`, `type`, `severity`, `coordinates` (Point), `confidence`, `segment_id`, `detected_at`

**segment_defects** - Aggregated defect statistics per segment
- `segment_id`, `total_defects`, `critical_count`, `average_severity`

**priority_rankings** - Priority scores and rankings
- `segment_id`, `priority_score`, `rank`, `estimated_cost`, `accessibility_score`

See [init-db.sql](./init-db.sql) for complete schema.

## 🔌 API Endpoints

### Dashboard API Integration

```typescript
// Get dashboard statistics
GET /api/dashboard/stats

// Get defects with filters
GET /api/dashboard/defects?severity=critical&bbox=...

// Upload video
POST /api/video/upload
```

### ExportSIG Service

```typescript
// Export GeoJSON
GET /api/export/map?format=geojson&bbox=...

// Export Shapefile
GET /api/export/map?format=shapefile

// Get MBTiles
GET /api/export/mbtiles?zoom_min=8&zoom_max=18

// WMS/WFS proxy
GET /api/wms?service=WMS&request=GetMap&...
GET /api/wfs?service=WFS&request=GetFeature&...
```

### Priorisation Service

```typescript
// Get priority list
GET /api/priority/list?limit=50&offset=0&region=...

// Get segment details
GET /api/priority/segment/:id

// Recalculate priorities
POST /api/priority/recalculate

// Get intervention plan
GET /api/priority/intervention-plan?budget=100000

// Get statistics
GET /api/priority/statistics
```

## 🧪 Testing

### Dashboard
```bash
cd dashboard
npm test
npm run test:coverage
```

### Backend Services
```bash
cd export-sig  # or priorisation
npm test
npm run test:cov
```

## 📊 Priority Algorithm

The priority score uses a weighted multi-factor formula:

```
priority_score = 
  (0.4 × severity) +
  (0.25 × traffic_importance) +
  (0.2 × defect_density) +
  (0.1 × cost_efficiency) -
  (0.05 × accessibility_penalty)
```

Configurable via environment variables in `.env`

## 🎨 UI Screenshots

### Dashboard
- KPI cards showing total defects, critical count, segments analyzed
- Bar charts for defect types and regions
- Line chart for detection timeline
- Pie chart for severity distribution

### Map View
- Color-coded markers by severity (green/yellow/orange/red)
- Marker clustering for high-density areas
- Click markers for detailed popups
- Filters by type and severity

### Priority List
- Sortable table by rank, defects, priority score
- CSV export functionality
- Manual recalculation trigger

## 🔧 Configuration

### Environment Variables

**Dashboard (.env)**
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_EXPORT_SIG_URL=http://localhost:3003/api
VITE_PRIORITY_URL=http://localhost:3004/api
VITE_MAP_CENTER_LAT=33.5731
VITE_MAP_CENTER_LNG=-7.5898
```

**ExportSIG (.env)**
```env
DB_HOST=localhost
DB_PORT=5432
PORT=3003
GEOSERVER_URL=http://localhost:8080/geoserver
```

**Priorisation (.env)**
```env
DB_HOST=localhost
DB_PORT=5432
PORT=3004
SEVERITY_WEIGHT=0.4
TRAFFIC_WEIGHT=0.25
COST_PER_CRACK=50
COST_PER_POTHOLE=200
```

## 📚 Documentation

- [Dashboard README](./dashboard/README.md)
- [ExportSIG README](./export-sig/README.md)
- [Priorisation README](./priorisation/README.md)
- [Frontend Developer Prompt](./frontend-developer-prompt.md)

## 🐳 Docker Commands

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Rebuild services
docker-compose up -d --build

# Access database
docker exec -it roadsense-postgres psql -U postgres -d roadsense
```

## 🔐 Security

- CORS configured for trusted origins
- Input validation with class-validator
- Parameterized SQL queries (TypeORM)
- Rate limiting recommended for production
- Environment-based configuration

## 📈 Performance

- Database indexing on spatial columns (GIST)
- React Query caching (5-minute stale time)
- Marker clustering for large datasets
- Pagination for large lists (50 items/page)
- Optimized Docker builds with multi-stage

## 🛠️ Development

### Code Quality

```bash
# Linting
npm run lint

# Formatting
npm run format

# Type checking
npx tsc --noEmit
```

### Database Migrations

```bash
# Generate migration
npm run typeorm migration:generate -- -n MigrationName

# Run migrations
npm run typeorm migration:run
```

## 📝 Project Status

**Current Progress:** 100% Frontend Infrastructure Complete

✅ Dashboard with all pages implemented
✅ ExportSIG service with GeoJSON/Shapefile/MBTiles
✅ Priorisation service with priority algorithm
✅ Docker Compose orchestration
✅ Complete documentation

**Next Steps (Integration with ML Services):**
- Connect to IngestionVideo service for uploads
- Integrate DetectionFissures for defect detection
- Connect GeoRef service for coordinates
- Link ScoreGravite for severity scoring

## 👥 Team

- **Frontend Developer** - Dashboard, ExportSIG, Priorisation
- **Backend Developer 1** - ML/DL services (DetectionFissures, ScoreGravite)
- **Backend Developer 2** - IngestionVideo, GeoRef services

**Stakeholders:**
- Prof Lachgar
- Prof ML/DL
- Prof Datamining

## 📄 License

Part of the RoadSense Project - Intelligent Road Analysis System

## 🤝 Contributing

1. Follow the established project structure
2. Use TypeScript for type safety
3. Write tests for new features
4. Update documentation
5. Follow ESLint/Prettier rules

## 📞 Support

For issues or questions, create an issue in the project repository or contact the development team.

---

**Built with ❤️ for intelligent road infrastructure management**
