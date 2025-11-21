# RoadSense Priorisation Service

Priority calculation and intervention planning service for the RoadSense system. Ranks road segments by repair urgency using multi-factor algorithm.

## Features

- **Priority Calculation** - Multi-weighted algorithm considering severity, traffic, density, cost, and accessibility
- **Automated Rankings** - Automatically ranks all road segments by priority score
- **Cost Estimation** - Calculates estimated repair costs per segment
- **Intervention Planning** - Generates optimal repair sequences within budget constraints
- **Scheduled Recalculation** - Automatic priority updates via cron jobs
- **Manual Overrides** - Ability to manually adjust traffic importance and accessibility scores

## Technology Stack

- **NestJS** - Progressive Node.js framework
- **TypeORM** - ORM for PostgreSQL
- **PostgreSQL** - Relational database
- **@nestjs/schedule** - Cron job scheduling
- **class-validator** - DTO validation

## Prerequisites

- Node.js 18+
- PostgreSQL 14+

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Configure environment variables:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=roadsense

PORT=3004

# Priority algorithm weights (must sum to ~1.0)
SEVERITY_WEIGHT=0.4
TRAFFIC_WEIGHT=0.25
DENSITY_WEIGHT=0.2
COST_EFFICIENCY_WEIGHT=0.1
ACCESSIBILITY_PENALTY=0.05

# Cost per defect type
COST_PER_CRACK=50
COST_PER_POTHOLE=200
COST_PER_OTHER=100

# Cron schedule
RECALCULATION_CRON=0 2 * * *
```

4. Set up database schema:
```sql
-- See Database Schema section below
```

## Development

Start development server:
```bash
npm run start:dev
```

The service will be available at `http://localhost:3004`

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

Build and run:
```bash
docker build -t roadsense-priorisation .
docker run -p 3004:3004 --env-file .env roadsense-priorisation
```

## API Endpoints

### Get Priority List
```
GET /api/priority/list?limit=50&offset=0&region=<name>&minSeverity=<level>
```

Query Parameters:
- `limit` (optional): Number of results (default: 50)
- `offset` (optional): Pagination offset (default: 0)
- `region` (optional): Filter by region name
- `minSeverity` (optional): Minimum severity level

Response:
```json
{
  "data": [
    {
      "id": "uuid",
      "segmentName": "Route Nationale 1 - Segment A",
      "region": "Casablanca",
      "totalDefects": 45,
      "criticalCount": 12,
      "priorityScore": 85.3,
      "rank": 1,
      "estimatedCost": 12500.00,
      "accessibilityScore": 3
    }
  ],
  "total": 150
}
```

### Get Segment Details
```
GET /api/priority/segment/:id
```

Returns detailed information about a specific road segment.

### Recalculate Priorities
```
POST /api/priority/recalculate
```

Triggers manual priority recalculation for all segments.

Response:
```json
{
  "message": "Priorities recalculated successfully"
}
```

### Get Intervention Plan
```
GET /api/priority/intervention-plan?budget=100000
```

Query Parameters:
- `budget` (optional): Maximum budget for interventions

Response:
```json
{
  "plan": [
    {
      "rank": 1,
      "segmentId": "uuid",
      "segmentName": "Route Nationale 1 - Segment A",
      "priorityScore": 85.3,
      "estimatedCost": 12500,
      "accessibilityScore": 3
    }
  ],
  "totalSegments": 8,
  "totalCost": 95000,
  "remainingBudget": 5000,
  "estimatedDuration": "16 days"
}
```

### Get Statistics
```
GET /api/priority/statistics
```

Response:
```json
{
  "totalSegments": 150,
  "totalRankings": 145,
  "averagePriorityScore": 52.3,
  "totalEstimatedCost": 1250000
}
```

### Update Segment
```
PATCH /api/priority/segment/:id
```

Body:
```json
{
  "trafficImportance": 9,
  "accessibilityScore": 4
}
```

Manually override segment properties and trigger recalculation.

## Priority Score Algorithm

The priority score is calculated using a weighted formula:

```
priority_score = 
  (SEVERITY_WEIGHT × normalized_severity) +
  (TRAFFIC_WEIGHT × normalized_traffic) +
  (DENSITY_WEIGHT × defects_per_km) +
  (COST_EFFICIENCY_WEIGHT × (severity × count / cost)) -
  (ACCESSIBILITY_PENALTY × accessibility_normalized)
```

### Factors:

1. **Severity (40%)** - Average severity of defects (0-3 scale)
2. **Traffic Importance (25%)** - Road classification/traffic volume (0-10 scale)
3. **Defect Density (20%)** - Number of defects per kilometer
4. **Cost Efficiency (10%)** - Severity impact per unit cost
5. **Accessibility (-5%)** - Difficulty of access (penalty, 0-10 scale)

### Traffic Importance Scale:
- 10: Highway/Motorway
- 8: Primary road
- 6: Secondary road
- 4: Tertiary road
- 3: Residential street
- 1: Service road

### Accessibility Score:
- 1-3: Easy access (urban, near depot)
- 4-6: Moderate access
- 7-10: Difficult access (rural, remote)

## Cost Estimation

Cost is estimated based on:

1. **Base Cost**:
   - Cracks: $50 per defect
   - Potholes: $200 per defect
   - Other: $100 per defect

2. **Severity Multiplier**:
   - High (2.5-3.0): 1.5×
   - Medium (1.5-2.5): 1.2×
   - Low (0.5-1.5): 1.0×
   - Very Low (<0.5): 0.8×

3. **Length Factor**: +20% for segments >10km

4. **Critical Premium**: +$500 per critical defect

## Database Schema

### road_segments
```sql
CREATE TABLE road_segments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    geometry GEOMETRY(LineString, 4326),
    segment_name VARCHAR(255) NOT NULL,
    traffic_importance INT CHECK (traffic_importance BETWEEN 1 AND 10),
    length_meters FLOAT NOT NULL,
    region VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);
```

### segment_defects
```sql
CREATE TABLE segment_defects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    segment_id UUID REFERENCES road_segments(id),
    total_defects INT DEFAULT 0,
    critical_count INT DEFAULT 0,
    high_count INT DEFAULT 0,
    medium_count INT DEFAULT 0,
    low_count INT DEFAULT 0,
    average_severity FLOAT DEFAULT 0,
    last_updated TIMESTAMP DEFAULT NOW()
);
```

### priority_rankings
```sql
CREATE TABLE priority_rankings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    segment_id UUID REFERENCES road_segments(id),
    priority_score FLOAT NOT NULL,
    rank INT NOT NULL,
    estimated_cost FLOAT NOT NULL,
    accessibility_score INT DEFAULT 5,
    computed_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_priority_rank ON priority_rankings(rank);
CREATE INDEX idx_priority_score ON priority_rankings(priority_score DESC);
```

## Scheduled Jobs

### Daily Recalculation
- **Schedule**: Every day at 2:00 AM (configurable)
- **Action**: Recalculates priorities for all segments
- **Duration**: ~5-10 minutes for 1000 segments

## Testing

Run tests:
```bash
npm test
```

Run with coverage:
```bash
npm run test:cov
```

## Integration with Dashboard

The dashboard consumes the priority API:

```typescript
// Fetch priority list
const response = await axios.get('http://localhost:3004/api/priority/list', {
  params: { limit: 50, offset: 0 }
})

// Trigger recalculation
await axios.post('http://localhost:3004/api/priority/recalculate')
```

## Performance Considerations

- Priority recalculation is O(n) where n = number of segments
- Use database indexing on `rank` and `priority_score`
- Consider caching for frequently accessed lists
- Batch updates during recalculation

## License

Part of the RoadSense Project - Intelligent Road Analysis System
