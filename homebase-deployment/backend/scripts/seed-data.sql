-- Sample seed data for testing HomeBase
-- Run this AFTER setting up the main schema

-- Note: You'll need actual user IDs from your auth.users table
-- Replace 'YOUR_USER_ID_1' and 'YOUR_USER_ID_2' with real UUIDs

-- Create a test household
INSERT INTO households (name) 
VALUES ('The Smiths');

-- Get the household ID (you'll see this in the output)
-- Let's assume it's stored in a variable for demonstration

-- Example: Add a test user profile (replace with real user ID from auth.users)
-- INSERT INTO profiles (id, household_id, full_name)
-- VALUES ('YOUR_USER_ID_1', 'HOUSEHOLD_ID_FROM_ABOVE', 'John Smith');

-- Sample groceries
-- INSERT INTO groceries (household_id, item_name, category, quantity)
-- VALUES 
--   ('HOUSEHOLD_ID', 'Bananas', 'produce', '2 lbs'),
--   ('HOUSEHOLD_ID', 'Milk', 'dairy', '1 gallon'),
--   ('HOUSEHOLD_ID', 'Bread', 'bakery', '1 loaf'),
--   ('HOUSEHOLD_ID', 'Chicken', 'meat', '2 lbs'),
--   ('HOUSEHOLD_ID', 'Ice Cream', 'frozen', '1 pint');

-- Sample tasks
-- INSERT INTO tasks (household_id, title, description, priority)
-- VALUES 
--   ('HOUSEHOLD_ID', 'Clean kitchen', 'Wipe down counters and mop floor', 'high'),
--   ('HOUSEHOLD_ID', 'Take out trash', NULL, 'medium'),
--   ('HOUSEHOLD_ID', 'Water plants', 'Don''t forget the succulents!', 'low');

-- Sample calendar events
-- INSERT INTO events (household_id, title, description, event_type, start_time, color)
-- VALUES 
--   ('HOUSEHOLD_ID', 'Dentist Appointment', 'Dr. Smith at 2pm', 'appointment', '2026-02-15 14:00:00', '#A7C7E7'),
--   ('HOUSEHOLD_ID', 'Movie Night', 'Watch Dune Part 2', 'social', '2026-02-20 19:00:00', '#D4A5A5'),
--   ('HOUSEHOLD_ID', 'Grocery Shopping', 'Weekly grocery run', 'chore', '2026-02-10 10:00:00', '#A8B897');

-- To use this file:
-- 1. Sign up a user in your app
-- 2. Get their user ID from Supabase Dashboard → Authentication → Users
-- 3. Get the household ID after they create one
-- 4. Replace the placeholder IDs above
-- 5. Run this SQL in Supabase SQL Editor
