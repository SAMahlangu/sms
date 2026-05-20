-- ============================================================================
-- Smart Residence Management System - Demo Credentials & Test Data
-- ============================================================================
-- This file contains demo users and test data for development/testing
-- Copy and paste these into your Supabase SQL Editor AFTER running DATABASE_SETUP.sql
-- ============================================================================

-- ============================================================================
-- DEMO USERS - All passwords hashed with bcryptjs (cost factor 10)
-- ============================================================================
-- Password for all demo users: "password123"
-- Hash: $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36icoixW

-- ============================================================================
-- STUDENT USER
-- ============================================================================
INSERT INTO users (id, username, email, password_hash, first_name, last_name, phone, role, is_active, created_at, updated_at)
VALUES 
  ('student-001', 'john_student', 'john@university.edu', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36icoixW', 'John', 'Smith', '1234567890', 'STUDENT', true, NOW(), NOW()),
  ('student-002', 'jane_student', 'jane@university.edu', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36icoixW', 'Jane', 'Doe', '0987654321', 'STUDENT', true, NOW(), NOW());

-- ============================================================================
-- ADMIN USER
-- ============================================================================
INSERT INTO users (id, username, email, password_hash, first_name, last_name, phone, role, is_active, created_at, updated_at)
VALUES 
  ('admin-001', 'admin_user', 'admin@university.edu', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36icoixW', 'Admin', 'Manager', '5555555555', 'ADMIN', true, NOW(), NOW());

-- ============================================================================
-- RESIDENCE MANAGER USER
-- ============================================================================
INSERT INTO users (id, username, email, password_hash, first_name, last_name, phone, role, is_active, created_at, updated_at)
VALUES 
  ('manager-001', 'residence_mgr', 'manager@university.edu', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36icoixW', 'Robert', 'Johnson', '5556666666', 'RESIDENCE_MANAGER', true, NOW(), NOW());

-- ============================================================================
-- MAINTENANCE STAFF USER
-- ============================================================================
INSERT INTO users (id, username, email, password_hash, first_name, last_name, phone, role, is_active, created_at, updated_at)
VALUES 
  ('maintenance-001', 'maint_staff', 'maintenance@university.edu', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36icoixW', 'Carlos', 'Rodriguez', '5557777777', 'MAINTENANCE_STAFF', true, NOW(), NOW());

-- ============================================================================
-- STUDENT PROFILES
-- ============================================================================
INSERT INTO students (id, user_id, student_id, department, year_of_study, gender, emergency_contact, emergency_phone, created_at, updated_at)
VALUES 
  ('student-prof-001', 'student-001', 'STU001', 'Computer Science', 2, 'Male', 'Mary Smith', '1111111111', NOW(), NOW()),
  ('student-prof-002', 'student-002', 'STU002', 'Engineering', 3, 'Female', 'Robert Doe', '2222222222', NOW(), NOW());

-- ============================================================================
-- MAINTENANCE STAFF PROFILES
-- ============================================================================
INSERT INTO maintenance_staff (id, user_id, specialization, phone, is_available, created_at, updated_at)
VALUES 
  ('maint-prof-001', 'maintenance-001', 'Plumbing', '5557777777', true, NOW(), NOW());

-- ============================================================================
-- RESIDENCE BLOCKS
-- ============================================================================
INSERT INTO residence_blocks (id, name, location, total_rooms, gender_restricted, description, created_at, updated_at)
VALUES 
  ('block-001', 'North Hall', 'North Campus', 50, 'None', 'Modern residence hall with en-suite bathrooms', NOW(), NOW()),
  ('block-002', 'South Hall', 'South Campus', 60, 'None', 'Traditional residence hall with shared bathrooms', NOW(), NOW()),
  ('block-003', 'East Tower', 'East Campus', 40, 'Female', 'All-female residence tower with premium amenities', NOW(), NOW());

-- ============================================================================
-- ROOMS
-- ============================================================================
INSERT INTO rooms (id, room_number, block_id, floor, capacity, current_occupancy, is_available, amenities, rent_per_semester, created_at, updated_at)
VALUES 
  -- North Hall rooms
  ('room-001', 'N101', 'block-001', 1, 2, 1, true, '{"WiFi": true, "AC": true, "Bathroom": "En-suite", "Desk": 2}', 2500, NOW(), NOW()),
  ('room-002', 'N102', 'block-001', 1, 2, 0, true, '{"WiFi": true, "AC": true, "Bathroom": "En-suite", "Desk": 2}', 2500, NOW(), NOW()),
  ('room-003', 'N201', 'block-001', 2, 1, 1, false, '{"WiFi": true, "AC": true, "Bathroom": "En-suite", "Desk": 1}', 2000, NOW(), NOW()),
  
  -- South Hall rooms
  ('room-004', 'S101', 'block-002', 1, 2, 0, true, '{"WiFi": true, "AC": false, "Bathroom": "Shared", "Desk": 2}', 1800, NOW(), NOW()),
  ('room-005', 'S102', 'block-002', 1, 2, 0, true, '{"WiFi": true, "AC": false, "Bathroom": "Shared", "Desk": 2}', 1800, NOW(), NOW()),
  ('room-006', 'S201', 'block-002', 2, 1, 0, true, '{"WiFi": true, "AC": false, "Bathroom": "Shared", "Desk": 1}', 1500, NOW(), NOW()),
  
  -- East Tower (Female) rooms
  ('room-007', 'E101', 'block-003', 1, 2, 1, true, '{"WiFi": true, "AC": true, "Bathroom": "En-suite", "Desk": 2, "Lounge": true}', 3000, NOW(), NOW()),
  ('room-008', 'E102', 'block-003', 1, 2, 0, true, '{"WiFi": true, "AC": true, "Bathroom": "En-suite", "Desk": 2, "Lounge": true}', 3000, NOW(), NOW());

-- ============================================================================
-- ASSIGN STUDENTS TO ROOMS
-- ============================================================================
UPDATE students SET room_id = 'room-001' WHERE id = 'student-prof-001';
UPDATE students SET room_id = 'room-007' WHERE id = 'student-prof-002';

-- ============================================================================
-- ACCOMMODATION APPLICATIONS
-- ============================================================================
INSERT INTO accommodations (id, student_id, status, preferred_room_type, allocated_room_id, application_date, allocated_date, created_at, updated_at)
VALUES 
  ('accom-001', 'student-prof-001', 'ALLOCATED', 'Double Room', 'room-001', NOW() - INTERVAL '30 days', NOW() - INTERVAL '20 days', NOW() - INTERVAL '30 days', NOW() - INTERVAL '20 days'),
  ('accom-002', 'student-prof-002', 'ALLOCATED', 'Single Room', 'room-007', NOW() - INTERVAL '25 days', NOW() - INTERVAL '15 days', NOW() - INTERVAL '25 days', NOW() - INTERVAL '15 days');

-- ============================================================================
-- MAINTENANCE REQUESTS
-- ============================================================================
INSERT INTO maintenance_requests (id, student_id, room_id, title, description, category, priority, status, assigned_to_id, created_at, updated_at)
VALUES 
  ('maint-req-001', 'student-prof-001', 'room-001', 'Leaky Faucet', 'Bathroom sink is dripping water constantly', 'Plumbing', 'NORMAL', 'ASSIGNED', 'maint-prof-001', NOW() - INTERVAL '5 days', NOW() - INTERVAL '2 days'),
  ('maint-req-002', 'student-prof-002', 'room-007', 'AC Not Working', 'Air conditioning unit is making noise and not cooling', 'Electrical', 'URGENT', 'OPEN', NULL, NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days'),
  ('maint-req-003', 'student-prof-001', 'room-001', 'Door Lock Issue', 'Room door lock is stuck', 'General', 'LOW', 'COMPLETED', 'maint-prof-001', NOW() - INTERVAL '20 days', NOW() - INTERVAL '10 days');

-- ============================================================================
-- PAYMENTS
-- ============================================================================
INSERT INTO payments (id, student_id, amount, semester, status, payment_method, reference_number, created_at, completed_at)
VALUES 
  ('payment-001', 'student-prof-001', 2500, 'Fall 2025', 'COMPLETED', 'credit_card', 'REF-001-2025', NOW() - INTERVAL '15 days', NOW() - INTERVAL '10 days'),
  ('payment-002', 'student-prof-002', 3000, 'Fall 2025', 'PENDING', 'bank_transfer', 'REF-002-2025', NOW() - INTERVAL '3 days', NULL);

-- ============================================================================
-- NOTIFICATIONS
-- ============================================================================
INSERT INTO notifications (id, user_id, title, message, type, is_read, created_at)
VALUES 
  ('notif-001', 'student-001', 'Maintenance Request Assigned', 'Your maintenance request for leaky faucet has been assigned', 'MAINTENANCE', true, NOW() - INTERVAL '2 days'),
  ('notif-002', 'student-002', 'Urgent AC Issue', 'Please contact maintenance immediately regarding your AC unit', 'MAINTENANCE', false, NOW() - INTERVAL '2 hours'),
  ('notif-003', 'student-001', 'Payment Received', 'Your accommodation payment has been received and processed', 'PAYMENT', true, NOW() - INTERVAL '10 days'),
  ('notif-004', 'student-002', 'Payment Due', 'Your accommodation payment is due by the end of this month', 'PAYMENT', false, NOW() - INTERVAL '1 day');

-- ============================================================================
-- ANNOUNCEMENTS
-- ============================================================================
INSERT INTO announcements (id, title, message, target_audience, block_id, created_by_id, created_at, updated_at)
VALUES 
  ('announce-001', 'Water Maintenance - North Hall', 'Water will be shut off in North Hall on Saturday from 9am-12pm for maintenance', 'block_specific', 'block-001', 'manager-001', NOW() - INTERVAL '3 days', NOW() - INTERVAL '3 days'),
  ('announce-002', 'Spring Semester Starts', 'Welcome! The spring semester is starting. Check your email for important information', 'all', NULL, 'admin-001', NOW() - INTERVAL '10 days', NOW() - INTERVAL '10 days'),
  ('announce-003', 'Laundry Room Closed', 'The laundry room in South Hall will be closed for renovation until next week', 'students', 'block-002', 'manager-001', NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day');

-- ============================================================================
-- COMPLAINTS
-- ============================================================================
INSERT INTO complaints (id, student_id, title, description, status, priority, created_at, updated_at)
VALUES 
  ('complaint-001', 'student-prof-001', 'Noisy Neighbors', 'Neighbors are playing loud music at late hours every night', 'open', 'normal', NOW() - INTERVAL '5 days', NOW() - INTERVAL '5 days'),
  ('complaint-002', 'student-prof-002', 'Dirty Common Area', 'The common lounge area is not being cleaned regularly', 'in_review', 'normal', NOW() - INTERVAL '3 days', NOW() - INTERVAL '2 days');

-- ============================================================================
-- ANALYTICS DATA
-- ============================================================================
INSERT INTO analytics_data (id, metric_type, value, block_id, room_id, timestamp)
VALUES 
  ('analytics-001', 'occupancy', 0.85, 'block-001', NULL, NOW() - INTERVAL '1 day'),
  ('analytics-002', 'occupancy', 0.70, 'block-002', NULL, NOW() - INTERVAL '1 day'),
  ('analytics-003', 'occupancy', 0.90, 'block-003', NULL, NOW() - INTERVAL '1 day'),
  ('analytics-004', 'maintenance_requests', 3, NULL, NULL, NOW() - INTERVAL '1 day'),
  ('analytics-005', 'maintenance_completed', 1, NULL, NULL, NOW() - INTERVAL '1 day');

-- ============================================================================
-- END OF DEMO DATA
-- ============================================================================
-- Demo credentials created successfully!
-- You can now log in with these credentials:
--
-- STUDENT:
--   Username: john_student
--   Password: password123
--
-- ADMIN:
--   Username: admin_user
--   Password: password123
--
-- RESIDENCE MANAGER:
--   Username: residence_mgr
--   Password: password123
--
-- MAINTENANCE STAFF:
--   Username: maint_staff
--   Password: password123
--
-- All passwords are: password123
-- ============================================================================
