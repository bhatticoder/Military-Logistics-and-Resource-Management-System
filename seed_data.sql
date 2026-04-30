USE MilitaryLogistics;
GO

-- Insert Bases
INSERT INTO Base (base_name, location, capacity) VALUES 
('Fort Eagle', 'Islamabad', 5000),
('Desert Fox Outpost', 'Thar Desert', 1200),
('Coastal Guard HQ', 'Karachi', 3500),
('Mountain Watch', 'Skardu', 800),
('Border Shield', 'Quetta', 2500),
('Central Command', 'Lahore', 6000),
('Aviation Hub', 'Sargodha', 3000),
('Western Gate', 'Peshawar', 2800),
('Northern Bastion', 'Gilgit', 1500);

-- Insert Units
INSERT INTO Unit (unit_name, unit_type, base_id) VALUES
('1st Infantry Div', 'Infantry', 1),
('12th Armored Reg', 'Armored', 2),
('Special Services Group', 'Special Forces', 1),
('Coastal Artillery', 'Artillery', 3),
('High Altitude Rangers', 'Mountain Infantry', 4),
('Signals Corps', 'Communication', 6);

-- Insert Personnel
INSERT INTO Personnel (full_name, rank, role_type, unit_id, base_id) VALUES
('Mudassir Bhatti', 'Major', 'Officer', 1, 1),
('Muhammad Asim', 'Captain', 'Officer', 3, 1),
('Sarah Khan', 'Lieutenant', 'Officer', 5, 4),
('Ahmed Shah', 'Havildar', 'Soldier', 1, 1),
('Zain Ali', 'Sepoy', 'Soldier', 2, 2),
('Fatima Jinnah', 'Major', 'Officer', 6, 6);

-- Insert Supplies
INSERT INTO Supply (supply_name, category, quantity_in_stock, unit_of_measure) VALUES
('Standard Ammo (5.56mm)', 'Ammunition', 500000, 'rounds'),
('MRE Packets', 'Food', 15000, 'boxes'),
('JP-8 Fuel', 'Fuel', 100000, 'liters'),
('Medical Kits', 'Medical', 2000, 'kits'),
('Uniform Sets', 'Clothing', 5000, 'sets');

-- Insert Equipment
INSERT INTO Equipment (equipment_name, status, base_id, unit_id) VALUES
('Al-Khalid MBT', 'Serviceable', 2, 2),
('PAC JF-17 Thunder', 'Maintenance', 7, NULL),
('Type 85 IIAP', 'Serviceable', 2, 2),
('Hilux Tech Truck', 'Serviceable', 1, 1),
('High Altitude Gear', 'Serviceable', 4, 5);

-- Insert Missions
INSERT INTO Mission (mission_name, start_date, unit_id) VALUES
('Operation Zarb-e-Azb', '2025-01-01', 1),
('Border Patrol 2026', '2026-04-15', 5),
('Thar Exercise', '2026-05-10', 2);

-- Insert Convoys
INSERT INTO Convoy (origin_base_id, destination_base_id, departure_date, convoy_status) VALUES
(1, 4, '2026-05-01', 'Scheduled'),
(6, 2, '2026-04-28', 'InProgress');
