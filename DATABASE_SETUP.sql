-- ============================================================================
-- Smart Residence Management System - Supabase PostgreSQL Setup
-- ============================================================================
-- This file contains all SQL queries needed to set up the database schema
-- Copy and paste these into your Supabase SQL Editor
-- ============================================================================

-- ============================================================================
-- STEP 1: Create ENUM Types
-- ============================================================================
-- Run these first to create custom enumerated types

CREATE TYPE user_role AS ENUM ('STUDENT', 'ADMIN', 'RESIDENCE_MANAGER', 'MAINTENANCE_STAFF');
CREATE TYPE application_status AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'ALLOCATED');
CREATE TYPE maintenance_status AS ENUM ('OPEN', 'ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'CLOSED');
CREATE TYPE maintenance_priority AS ENUM ('LOW', 'NORMAL', 'HIGH', 'URGENT');
CREATE TYPE payment_status AS ENUM ('PENDING', 'COMPLETED', 'FAILED', 'REFUNDED');
CREATE TYPE notification_type AS ENUM ('ANNOUNCEMENT', 'MAINTENANCE', 'PAYMENT', 'APPLICATION', 'SYSTEM');

-- ============================================================================
-- STEP 2: Create Tables
-- ============================================================================

-- ============================================================================
-- Users table - Core user information
-- ============================================================================
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  first_name TEXT,
  last_name TEXT,
  phone TEXT,
  avatar TEXT,
  role user_role DEFAULT 'STUDENT',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX users_email_idx ON users(email);
CREATE INDEX users_username_idx ON users(username);
CREATE INDEX users_role_idx ON users(role);

-- ============================================================================
-- ResidenceBlock table - Residence buildings/blocks
-- ============================================================================
CREATE TABLE residence_blocks (
  id TEXT PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  location TEXT,
  total_rooms INT,
  gender_restricted TEXT,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX residence_blocks_name_idx ON residence_blocks(name);

-- ============================================================================
-- Room table - Individual rooms in residence blocks
-- ============================================================================
CREATE TABLE rooms (
  id TEXT PRIMARY KEY,
  room_number TEXT UNIQUE NOT NULL,
  block_id TEXT NOT NULL REFERENCES residence_blocks(id) ON DELETE CASCADE,
  floor INT,
  capacity INT DEFAULT 1,
  current_occupancy INT DEFAULT 0,
  is_available BOOLEAN DEFAULT true,
  amenities JSONB,
  rent_per_semester FLOAT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX rooms_block_id_idx ON rooms(block_id);
CREATE INDEX rooms_is_available_idx ON rooms(is_available);

-- ============================================================================
-- Student table - Student-specific information
-- ============================================================================
CREATE TABLE students (
  id TEXT PRIMARY KEY,
  user_id TEXT UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  student_id TEXT UNIQUE NOT NULL,
  department TEXT,
  year_of_study INT,
  gender TEXT,
  emergency_contact TEXT,
  emergency_phone TEXT,
  room_id TEXT REFERENCES rooms(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX students_student_id_idx ON students(student_id);
CREATE INDEX students_room_id_idx ON students(room_id);

-- ============================================================================
-- MaintenanceStaff table - Maintenance staff information
-- ============================================================================
CREATE TABLE maintenance_staff (
  id TEXT PRIMARY KEY,
  user_id TEXT UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  specialization TEXT,
  phone TEXT,
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX maintenance_staff_is_available_idx ON maintenance_staff(is_available);

-- ============================================================================
-- Accommodation table - Room allocation applications
-- ============================================================================
CREATE TABLE accommodations (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  status application_status DEFAULT 'PENDING',
  preferred_room_type TEXT,
  allocated_room_id TEXT,
  application_date TIMESTAMP DEFAULT NOW(),
  allocated_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX accommodations_student_id_idx ON accommodations(student_id);
CREATE INDEX accommodations_status_idx ON accommodations(status);

-- ============================================================================
-- MaintenanceRequest table - Maintenance/repair requests from students
-- ============================================================================
CREATE TABLE maintenance_requests (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  room_id TEXT REFERENCES rooms(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT,
  priority maintenance_priority DEFAULT 'NORMAL',
  status maintenance_status DEFAULT 'OPEN',
  assigned_to_id TEXT REFERENCES maintenance_staff(id) ON DELETE SET NULL,
  image_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  completed_at TIMESTAMP
);

CREATE INDEX maintenance_requests_student_id_idx ON maintenance_requests(student_id);
CREATE INDEX maintenance_requests_status_idx ON maintenance_requests(status);
CREATE INDEX maintenance_requests_priority_idx ON maintenance_requests(priority);
CREATE INDEX maintenance_requests_assigned_to_id_idx ON maintenance_requests(assigned_to_id);

-- ============================================================================
-- Payment table - Fee/rent payment tracking
-- ============================================================================
CREATE TABLE payments (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  amount FLOAT NOT NULL,
  semester TEXT,
  status payment_status DEFAULT 'PENDING',
  payment_method TEXT,
  reference_number TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  completed_at TIMESTAMP
);

CREATE INDEX payments_student_id_idx ON payments(student_id);
CREATE INDEX payments_status_idx ON payments(status);

-- ============================================================================
-- Notification table - User notifications/alerts
-- ============================================================================
CREATE TABLE notifications (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT,
  type notification_type DEFAULT 'SYSTEM',
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX notifications_user_id_idx ON notifications(user_id);
CREATE INDEX notifications_is_read_idx ON notifications(is_read);

-- ============================================================================
-- Announcement table - Announcements for residents
-- ============================================================================
CREATE TABLE announcements (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  message TEXT,
  target_audience TEXT DEFAULT 'all',
  block_id TEXT REFERENCES residence_blocks(id) ON DELETE SET NULL,
  created_by_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX announcements_created_by_id_idx ON announcements(created_by_id);
CREATE INDEX announcements_target_audience_idx ON announcements(target_audience);

-- ============================================================================
-- Complaint table - Student complaints/issues
-- ============================================================================
CREATE TABLE complaints (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT DEFAULT 'open',
  priority TEXT DEFAULT 'normal',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX complaints_student_id_idx ON complaints(student_id);
CREATE INDEX complaints_status_idx ON complaints(status);

-- ============================================================================
-- AnalyticsData table - Metrics and analytics data
-- ============================================================================
CREATE TABLE analytics_data (
  id TEXT PRIMARY KEY,
  metric_type TEXT NOT NULL,
  value FLOAT NOT NULL,
  block_id TEXT,
  room_id TEXT,
  timestamp TIMESTAMP DEFAULT NOW()
);

CREATE INDEX analytics_data_metric_type_idx ON analytics_data(metric_type);
CREATE INDEX analytics_data_timestamp_idx ON analytics_data(timestamp);

-- ============================================================================
-- AIRecommendation table - AI-generated recommendations
-- ============================================================================
CREATE TABLE ai_recommendations (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  data JSONB NOT NULL,
  confidence FLOAT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX ai_recommendations_type_idx ON ai_recommendations(type);

-- ============================================================================
-- END OF DATABASE SETUP
-- ============================================================================
-- All tables and indexes have been created successfully
-- You can now use your Supabase database with the Smart Residence Management System
-- ============================================================================
