-- Initialize RoadSense Database
-- This script creates the database schema for the RoadSense system

-- Enable PostGIS extension
CREATE EXTENSION IF NOT EXISTS postgis;

-- Create road_segments table
CREATE TABLE IF NOT EXISTS road_segments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    geometry GEOMETRY(LineString, 4326) NOT NULL,
    segment_name VARCHAR(255) NOT NULL,
    traffic_importance INT CHECK (traffic_importance BETWEEN 1 AND 10),
    length_meters FLOAT NOT NULL,
    region VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create spatial index
CREATE INDEX IF NOT EXISTS idx_road_segments_geometry 
ON road_segments USING GIST(geometry);

-- Create defects table
CREATE TABLE IF NOT EXISTS defects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    type VARCHAR(50) CHECK (type IN ('crack', 'pothole', 'other')),
    severity VARCHAR(50) CHECK (severity IN ('low', 'medium', 'high', 'critical')),
    coordinates GEOMETRY(Point, 4326) NOT NULL,
    confidence FLOAT,
    area FLOAT,
    segment_id UUID,
    image_url VARCHAR(500),
    detected_at TIMESTAMP DEFAULT NOW()
);

-- Create spatial index
CREATE INDEX IF NOT EXISTS idx_defects_coordinates 
ON defects USING GIST(coordinates);

CREATE INDEX IF NOT EXISTS idx_defects_severity ON defects(severity);
CREATE INDEX IF NOT EXISTS idx_defects_detected_at ON defects(detected_at);

-- Create segment_defects table
CREATE TABLE IF NOT EXISTS segment_defects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    segment_id UUID REFERENCES road_segments(id) ON DELETE CASCADE,
    total_defects INT DEFAULT 0,
    critical_count INT DEFAULT 0,
    high_count INT DEFAULT 0,
    medium_count INT DEFAULT 0,
    low_count INT DEFAULT 0,
    average_severity FLOAT DEFAULT 0,
    last_updated TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_segment_defects_segment_id 
ON segment_defects(segment_id);

-- Create priority_rankings table
CREATE TABLE IF NOT EXISTS priority_rankings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    segment_id UUID REFERENCES road_segments(id) ON DELETE CASCADE,
    priority_score FLOAT NOT NULL,
    rank INT NOT NULL,
    estimated_cost FLOAT NOT NULL,
    accessibility_score INT DEFAULT 5,
    computed_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_priority_rank ON priority_rankings(rank);
CREATE INDEX IF NOT EXISTS idx_priority_score ON priority_rankings(priority_score DESC);
CREATE INDEX IF NOT EXISTS idx_priority_segment_id ON priority_rankings(segment_id);

-- Insert sample data (optional)
-- Uncomment to populate with test data

-- INSERT INTO road_segments (segment_name, geometry, traffic_importance, length_meters, region)
-- VALUES 
--     ('Route Nationale 1 - Segment A', 
--      ST_GeomFromText('LINESTRING(-7.5898 33.5731, -7.5920 33.5750)', 4326),
--      9, 2500, 'Casablanca'),
--     ('Avenue Mohammed V', 
--      ST_GeomFromText('LINESTRING(-7.6298 33.5931, -7.6320 33.5950)', 4326),
--      8, 1800, 'Casablanca');

-- INSERT INTO defects (type, severity, coordinates, confidence, segment_id)
-- VALUES
--     ('crack', 'high', ST_GeomFromText('POINT(-7.5900 33.5735)', 4326), 0.95, 
--      (SELECT id FROM road_segments WHERE segment_name = 'Route Nationale 1 - Segment A')),
--     ('pothole', 'critical', ST_GeomFromText('POINT(-7.5910 33.5740)', 4326), 0.92,
--      (SELECT id FROM road_segments WHERE segment_name = 'Route Nationale 1 - Segment A'));
