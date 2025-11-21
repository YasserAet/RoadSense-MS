# RoadSense Installation & Deployment Guide

Complete guide for setting up and deploying the RoadSense system.

## 📋 Table of Contents

1. [System Requirements](#system-requirements)
2. [Quick Start (Docker)](#quick-start-docker)
3. [Manual Installation](#manual-installation)
4. [Database Setup](#database-setup)
5. [Development Setup](#development-setup)
6. [Production Deployment](#production-deployment)
7. [Configuration](#configuration)
8. [Troubleshooting](#troubleshooting)

---

## System Requirements

### Minimum Requirements
- **CPU**: 4 cores
- **RAM**: 8 GB
- **Storage**: 50 GB
- **OS**: Linux (Ubuntu 20.04+), macOS, Windows 10/11 with WSL2

### Software Requirements
- **Node.js**: 18.0.0 or higher
- **Docker**: 24.0.0 or higher
- **Docker Compose**: 2.0.0 or higher
- **PostgreSQL**: 14.0 or higher (with PostGIS 3.0+)
- **Git**: 2.30.0 or higher

### Optional
- **GeoServer**: 2.24.0 or higher
- **GDAL**: 3.8.0 or higher

---

## Quick Start (Docker)

The fastest way to get RoadSense running.

### Step 1: Clone Repository

```bash
git clone https://github.com/YasserAet/RoadSense-MS.git
cd RoadSense-MS
```

### Step 2: Start All Services

```bash
docker-compose up -d
```

This command will:
- Build all Docker images
- Start PostgreSQL with PostGIS
- Start Dashboard (React frontend)
- Start ExportSIG service
- Start Priorisation service
- Start GeoServer (optional)

### Step 3: Access Services

- **Dashboard**: http://localhost
- **ExportSIG API**: http://localhost:3003/api
- **Priorisation API**: http://localhost:3004/api
- **GeoServer**: http://localhost:8080/geoserver
- **PostgreSQL**: localhost:5432

### Step 4: Initialize Database (First Time Only)

The database is automatically initialized via `init-db.sql`. To verify:

```bash
docker exec -it roadsense-postgres psql -U postgres -d roadsense -c "\dt"
```

You should see tables: `road_segments`, `defects`, `segment_defects`, `priority_rankings`

### Step 5: Verify Services

```bash
# Check all containers are running
docker-compose ps

# View logs
docker-compose logs -f

# Test API endpoints
curl http://localhost:3003/api/export/map?format=geojson
curl http://localhost:3004/api/priority/statistics
```

### Step 6: Stop Services

```bash
# Stop all services
docker-compose down

# Stop and remove volumes (WARNING: deletes all data)
docker-compose down -v
```

---

## Manual Installation

For development or custom deployments.

### Prerequisites Installation

#### Ubuntu/Debian

```bash
# Update package list
sudo apt update

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL with PostGIS
sudo apt install -y postgresql-14 postgresql-14-postgis-3

# Install GDAL
sudo apt install -y gdal-bin libgdal-dev

# Install build tools
sudo apt install -y build-essential
```

#### macOS

```bash
# Install Homebrew if not installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node@18

# Install PostgreSQL with PostGIS
brew install postgresql@14 postgis

# Install GDAL
brew install gdal

# Start PostgreSQL
brew services start postgresql@14
```

#### Windows (WSL2)

```powershell
# Enable WSL2 and install Ubuntu from Microsoft Store
wsl --install -d Ubuntu-22.04

# Then follow Ubuntu instructions above
```

### Project Setup

#### 1. Clone Repository

```bash
git clone https://github.com/YasserAet/RoadSense-MS.git
cd RoadSense-MS
```

#### 2. Install Dependencies

```bash
# Install all service dependencies
npm run install:all

# Or install individually
cd dashboard && npm install
cd ../export-sig && npm install
cd ../priorisation && npm install
```

#### 3. Configure Environment Variables

```bash
# Dashboard
cp dashboard/.env.example dashboard/.env
# Edit dashboard/.env with your settings

# ExportSIG
cp export-sig/.env.example export-sig/.env
# Edit export-sig/.env

# Priorisation
cp priorisation/.env.example priorisation/.env
# Edit priorisation/.env
```

---

## Database Setup

### Create Database

```bash
# Connect to PostgreSQL
sudo -u postgres psql

# In psql:
CREATE DATABASE roadsense;
\c roadsense
CREATE EXTENSION postgis;
\q
```

### Run Initialization Script

```bash
psql -U postgres -d roadsense -f init-db.sql
```

### Verify Tables

```bash
psql -U postgres -d roadsense -c "\dt"
```

Expected output:
```
              List of relations
 Schema |       Name        | Type  |  Owner
--------+-------------------+-------+----------
 public | defects           | table | postgres
 public | priority_rankings | table | postgres
 public | road_segments     | table | postgres
 public | segment_defects   | table | postgres
```

### Insert Sample Data (Optional)

```sql
-- Connect to database
psql -U postgres -d roadsense

-- Insert sample road segment
INSERT INTO road_segments (segment_name, geometry, traffic_importance, length_meters, region)
VALUES (
    'Route Nationale 1 - Segment A',
    ST_GeomFromText('LINESTRING(-7.5898 33.5731, -7.5920 33.5750)', 4326),
    9,
    2500,
    'Casablanca'
);

-- Insert sample defect
INSERT INTO defects (type, severity, coordinates, confidence, segment_id)
VALUES (
    'crack',
    'high',
    ST_GeomFromText('POINT(-7.5900 33.5735)', 4326),
    0.95,
    (SELECT id FROM road_segments WHERE segment_name = 'Route Nationale 1 - Segment A')
);
```

---

## Development Setup

### Start Individual Services

#### Dashboard (Frontend)

```bash
cd dashboard
npm run dev
```
Access at: http://localhost:3000

#### ExportSIG Service

```bash
cd export-sig
npm run start:dev
```
API at: http://localhost:3003

#### Priorisation Service

```bash
cd priorisation
npm run start:dev
```
API at: http://localhost:3004

### Development Tools

```bash
# Lint code
cd dashboard && npm run lint

# Format code
cd dashboard && npm run format

# Type check
cd dashboard && npx tsc --noEmit

# Run tests
cd dashboard && npm test

# Run tests with coverage
cd dashboard && npm run test:coverage
```

---

## Production Deployment

### Build Services

```bash
# Build all services
npm run build:all

# Or build individually
cd dashboard && npm run build
cd ../export-sig && npm run build
cd ../priorisation && npm run build
```

### Docker Production Deployment

#### 1. Build Production Images

```bash
docker-compose build --no-cache
```

#### 2. Configure Production Environment

Create `docker-compose.prod.yml`:

```yaml
version: '3.8'

services:
  postgres:
    image: postgis/postgis:15-3.4
    environment:
      POSTGRES_USER: ${DB_USER}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
      POSTGRES_DB: roadsense
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - roadsense-network
    restart: unless-stopped

  dashboard:
    build: ./dashboard
    environment:
      - VITE_API_BASE_URL=${API_BASE_URL}
      - VITE_EXPORT_SIG_URL=${EXPORT_SIG_URL}
      - VITE_PRIORITY_URL=${PRIORITY_URL}
    ports:
      - "80:80"
    depends_on:
      - export-sig
      - priorisation
    networks:
      - roadsense-network
    restart: unless-stopped

  export-sig:
    build: ./export-sig
    environment:
      - DB_HOST=postgres
      - DB_USERNAME=${DB_USER}
      - DB_PASSWORD=${DB_PASSWORD}
      - NODE_ENV=production
    ports:
      - "3003:3003"
    depends_on:
      - postgres
    networks:
      - roadsense-network
    restart: unless-stopped

  priorisation:
    build: ./priorisation
    environment:
      - DB_HOST=postgres
      - DB_USERNAME=${DB_USER}
      - DB_PASSWORD=${DB_PASSWORD}
      - NODE_ENV=production
    ports:
      - "3004:3004"
    depends_on:
      - postgres
    networks:
      - roadsense-network
    restart: unless-stopped

volumes:
  postgres_data:

networks:
  roadsense-network:
    driver: bridge
```

#### 3. Deploy

```bash
# Create production environment file
cp .env.example .env.prod
# Edit .env.prod with production values

# Start with production config
docker-compose -f docker-compose.prod.yml up -d
```

### Kubernetes Deployment (Advanced)

Create Kubernetes manifests in `k8s/` directory:

```yaml
# k8s/dashboard-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: roadsense-dashboard
spec:
  replicas: 2
  selector:
    matchLabels:
      app: dashboard
  template:
    metadata:
      labels:
        app: dashboard
    spec:
      containers:
      - name: dashboard
        image: roadsense/dashboard:latest
        ports:
        - containerPort: 80
        env:
        - name: VITE_API_BASE_URL
          valueFrom:
            configMapKeyRef:
              name: roadsense-config
              key: api-base-url
```

Deploy:
```bash
kubectl apply -f k8s/
```

---

## Configuration

### Dashboard Configuration

**File**: `dashboard/.env`

```env
# API Endpoints
VITE_API_BASE_URL=http://localhost:5000/api
VITE_EXPORT_SIG_URL=http://localhost:3003/api
VITE_PRIORITY_URL=http://localhost:3004/api

# Map Settings
VITE_MAP_CENTER_LAT=33.5731
VITE_MAP_CENTER_LNG=-7.5898
VITE_MAP_DEFAULT_ZOOM=12
```

### ExportSIG Configuration

**File**: `export-sig/.env`

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=roadsense

# Server
PORT=3003
NODE_ENV=development

# GeoServer
GEOSERVER_URL=http://localhost:8080/geoserver
GEOSERVER_WORKSPACE=roadsense
GEOSERVER_USERNAME=admin
GEOSERVER_PASSWORD=geoserver
```

### Priorisation Configuration

**File**: `priorisation/.env`

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=roadsense

# Server
PORT=3004

# Algorithm Weights
SEVERITY_WEIGHT=0.4
TRAFFIC_WEIGHT=0.25
DENSITY_WEIGHT=0.2
COST_EFFICIENCY_WEIGHT=0.1
ACCESSIBILITY_PENALTY=0.05

# Cost Estimation
COST_PER_CRACK=50
COST_PER_POTHOLE=200
COST_PER_OTHER=100

# Cron Schedule (daily at 2 AM)
RECALCULATION_CRON=0 2 * * *
```

---

## Troubleshooting

### Common Issues

#### 1. Docker containers fail to start

```bash
# Check logs
docker-compose logs

# Check individual service
docker-compose logs dashboard
docker-compose logs export-sig

# Restart services
docker-compose restart
```

#### 2. Database connection errors

```bash
# Verify PostgreSQL is running
docker-compose ps postgres

# Check database exists
docker exec -it roadsense-postgres psql -U postgres -l

# Test connection
docker exec -it roadsense-postgres psql -U postgres -d roadsense -c "SELECT version();"
```

#### 3. PostGIS extension not found

```sql
-- Connect to database
docker exec -it roadsense-postgres psql -U postgres -d roadsense

-- Enable PostGIS
CREATE EXTENSION IF NOT EXISTS postgis;

-- Verify
SELECT PostGIS_version();
```

#### 4. Port already in use

```bash
# Find process using port 3003
lsof -i :3003  # macOS/Linux
netstat -ano | findstr :3003  # Windows

# Kill process
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows

# Or change port in .env file
```

#### 5. GDAL not found (ExportSIG)

```bash
# Ubuntu/Debian
sudo apt install gdal-bin libgdal-dev

# macOS
brew install gdal

# Verify installation
gdalinfo --version
```

#### 6. npm install fails

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Health Checks

```bash
# Dashboard
curl http://localhost/

# ExportSIG
curl http://localhost:3003/api/export/map?format=geojson

# Priorisation
curl http://localhost:3004/api/priority/statistics

# PostgreSQL
docker exec roadsense-postgres pg_isready
```

### Performance Tuning

#### PostgreSQL

```sql
-- Optimize for GIS queries
ALTER SYSTEM SET shared_buffers = '256MB';
ALTER SYSTEM SET effective_cache_size = '1GB';
ALTER SYSTEM SET work_mem = '16MB';

-- Restart PostgreSQL
```

#### Node.js Services

```env
# Increase memory limit
NODE_OPTIONS=--max-old-space-size=4096
```

---

## Backup & Restore

### Backup Database

```bash
# Backup entire database
docker exec roadsense-postgres pg_dump -U postgres roadsense > backup.sql

# Backup with compression
docker exec roadsense-postgres pg_dump -U postgres roadsense | gzip > backup.sql.gz
```

### Restore Database

```bash
# Restore from backup
docker exec -i roadsense-postgres psql -U postgres roadsense < backup.sql

# Restore from compressed backup
gunzip < backup.sql.gz | docker exec -i roadsense-postgres psql -U postgres roadsense
```

---

## Monitoring

### Docker Stats

```bash
docker stats
```

### Service Logs

```bash
# Real-time logs
docker-compose logs -f

# Last 100 lines
docker-compose logs --tail=100

# Specific service
docker-compose logs -f dashboard
```

### Database Monitoring

```sql
-- Active connections
SELECT count(*) FROM pg_stat_activity;

-- Database size
SELECT pg_size_pretty(pg_database_size('roadsense'));

-- Table sizes
SELECT
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

---

## Security Recommendations

1. **Change default passwords** in production
2. **Use HTTPS** for all external connections
3. **Enable firewall** rules
4. **Implement rate limiting**
5. **Regular security updates**
6. **Database backups** scheduled daily
7. **Use secrets management** (Docker Secrets, Kubernetes Secrets)
8. **Enable SSL/TLS** for PostgreSQL connections

---

## Support

For issues or questions:
- Check [Troubleshooting](#troubleshooting) section
- Review [CONTRIBUTING.md](./CONTRIBUTING.md)
- Create an issue on GitHub
- Contact development team

---

**Installation Complete! 🎉**

Access your RoadSense dashboard at http://localhost
