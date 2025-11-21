# RoadSense ExportSIG Service

GIS export and spatial data service for the RoadSense system. Provides GeoJSON, Shapefile, MBTiles exports and WMS/WFS proxy capabilities.

## Features

- **GeoJSON Export** - Export defect data as GeoJSON FeatureCollection
- **Shapefile Export** - Generate Shapefiles compatible with QGIS/ArcGIS
- **MBTiles Export** - Create tiled map archives for offline use
- **WMS Proxy** - Web Map Service endpoints via GeoServer
- **WFS Proxy** - Web Feature Service endpoints via GeoServer
- **Spatial Filtering** - Filter exports by bounding box, date range, severity
- **Custom Projections** - Support for multiple coordinate reference systems

## Technology Stack

- **NestJS** - Progressive Node.js framework
- **TypeORM** - ORM for PostgreSQL/PostGIS
- **GDAL** - Geospatial Data Abstraction Library
- **GeoServer** - Open-source GIS server (external)
- **PostGIS** - Spatial database extension for PostgreSQL

## Prerequisites

- Node.js 18+
- PostgreSQL 14+ with PostGIS extension
- GDAL 3.8+
- GeoServer 2.24+ (optional, for WMS/WFS)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=roadsense

PORT=3003
NODE_ENV=development

GEOSERVER_URL=http://localhost:8080/geoserver
GEOSERVER_WORKSPACE=roadsense
GEOSERVER_USERNAME=admin
GEOSERVER_PASSWORD=geoserver
```

4. Set up PostGIS database:
```sql
CREATE DATABASE roadsense;
\c roadsense
CREATE EXTENSION postgis;
```

## Development

Start development server:
```bash
npm run start:dev
```

The service will be available at `http://localhost:3003`

## Building

Create production build:
```bash
npm run build
```

Start production server:
```bash
npm run start:prod
```

## Docker

Build Docker image:
```bash
docker build -t roadsense-export-sig .
```

Run container:
```bash
docker run -p 3003:3003 --env-file .env roadsense-export-sig
```

## API Endpoints

### Export Endpoints

#### Export GeoJSON
```
GET /api/export/map?format=geojson&bbox=<coords>&severity=<level>
```

Query Parameters:
- `format` (required): `geojson`
- `bbox` (optional): Bounding box as `minLng,minLat,maxLng,maxLat`
- `severity` (optional): Filter by severity (`low`, `medium`, `high`, `critical`)
- `date_range` (optional): Date range as `YYYY-MM-DD,YYYY-MM-DD`

Response:
```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [-7.5898, 33.5731]
      },
      "properties": {
        "id": "uuid",
        "type": "crack",
        "severity": "high",
        "confidence": 0.95,
        "detectedAt": "2024-01-15T10:30:00Z"
      }
    }
  ]
}
```

#### Export Shapefile
```
GET /api/export/map?format=shapefile
```

Returns a ZIP archive containing:
- `defects.shp` - Shapefile
- `defects.shx` - Shape index
- `defects.dbf` - Attribute data
- `defects.prj` - Projection information
- `defects.geojson` - GeoJSON version

#### Export MBTiles
```
GET /api/export/mbtiles?zoom_min=8&zoom_max=18
```

Query Parameters:
- `zoom_min` (optional): Minimum zoom level (default: 8)
- `zoom_max` (optional): Maximum zoom level (default: 18)

Returns: MBTiles file containing vector tiles

#### Custom Export
```
GET /api/export/custom
```

Query Parameters:
- `format`: Export format
- `projection`: Target CRS (e.g., `EPSG:4326`)
- `bbox`, `severity`, `dateRange`: Filters

### WMS/WFS Endpoints

#### WMS GetCapabilities
```
GET /api/wms?service=WMS&request=GetCapabilities
```

#### WMS GetMap
```
GET /api/wms?service=WMS&request=GetMap&layers=roadsense:defects&bbox=<coords>&width=800&height=600&srs=EPSG:4326&format=image/png
```

#### WFS GetFeature
```
GET /api/wfs?service=WFS&request=GetFeature&typeName=roadsense:defects&outputFormat=application/json
```

## Database Schema

### Defects Table
```sql
CREATE TABLE defects (
    id UUID PRIMARY KEY,
    type VARCHAR CHECK (type IN ('crack', 'pothole', 'other')),
    severity VARCHAR CHECK (severity IN ('low', 'medium', 'high', 'critical')),
    coordinates GEOMETRY(Point, 4326),
    confidence FLOAT,
    area FLOAT,
    segment_id VARCHAR,
    image_url VARCHAR,
    detected_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_defects_coordinates ON defects USING GIST(coordinates);
CREATE INDEX idx_defects_severity ON defects(severity);
CREATE INDEX idx_defects_detected_at ON defects(detected_at);
```

### Road Segments Table
```sql
CREATE TABLE road_segments (
    id UUID PRIMARY KEY,
    geometry GEOMETRY(LineString, 4326),
    segment_name VARCHAR(255),
    traffic_importance INT,
    length_meters FLOAT,
    region VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_road_segments_geometry ON road_segments USING GIST(geometry);
```

## GeoServer Configuration

1. **Create Workspace**
   - Name: `roadsense`
   - Namespace URI: `http://roadsense.org`

2. **Add PostGIS Data Store**
   - Name: `roadsense_db`
   - Host: `localhost`
   - Port: `5432`
   - Database: `roadsense`
   - Schema: `public`

3. **Publish Layers**
   - `roadsense:defects` - Defect points
   - `roadsense:road_segments` - Road geometries

4. **Create Styles (SLD)**

Defect severity style:
```xml
<StyledLayerDescriptor>
  <NamedLayer>
    <Name>defects_severity</Name>
    <UserStyle>
      <FeatureTypeStyle>
        <Rule>
          <Name>Critical</Name>
          <Filter>
            <PropertyIsEqualTo>
              <PropertyName>severity</PropertyName>
              <Literal>critical</Literal>
            </PropertyIsEqualTo>
          </Filter>
          <PointSymbolizer>
            <Graphic>
              <Mark>
                <WellKnownName>circle</WellKnownName>
                <Fill>
                  <CssParameter name="fill">#d32f2f</CssParameter>
                </Fill>
              </Mark>
              <Size>10</Size>
            </Graphic>
          </PointSymbolizer>
        </Rule>
        <!-- Add rules for high, medium, low -->
      </FeatureTypeStyle>
    </UserStyle>
  </NamedLayer>
</StyledLayerDescriptor>
```

## Testing

Run unit tests:
```bash
npm test
```

Run e2e tests:
```bash
npm run test:e2e
```

Run with coverage:
```bash
npm run test:cov
```

## Integration with Dashboard

The dashboard consumes these endpoints:

```typescript
// Export GeoJSON
const response = await axios.get('http://localhost:3003/api/export/map', {
  params: { format: 'geojson', severity: 'critical' },
  responseType: 'blob'
})

// Export Shapefile
const response = await axios.get('http://localhost:3003/api/export/map', {
  params: { format: 'shapefile' },
  responseType: 'blob'
})
```

## Troubleshooting

**GDAL not found**
```bash
# Ubuntu/Debian
sudo apt-get install gdal-bin libgdal-dev

# macOS
brew install gdal
```

**PostGIS extension error**
```sql
-- As postgres superuser
CREATE EXTENSION IF NOT EXISTS postgis;
```

**GeoServer connection failed**
- Verify GeoServer is running on port 8080
- Check workspace and datastore configuration
- Verify credentials in `.env`

## Performance Optimization

- Enable spatial indexing on geometry columns
- Use `ST_Within` with bounding boxes for spatial queries
- Implement caching for frequently requested exports
- Use streaming for large dataset exports
- Configure connection pooling for database

## Security

- Enable CORS only for trusted origins
- Validate all user inputs
- Use parameterized queries to prevent SQL injection
- Secure GeoServer with authentication
- Implement rate limiting for export endpoints

## License

Part of the RoadSense Project - Intelligent Road Analysis System
