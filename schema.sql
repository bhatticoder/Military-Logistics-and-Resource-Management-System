-- Military Logistics and Resource Management System
-- Database Schema for Pakistan Military Context

CREATE DATABASE MilitaryLogistics;
GO

USE MilitaryLogistics;
GO

-- 1. Base Table
CREATE TABLE Base (
    base_id INT PRIMARY KEY IDENTITY(1,1),
    base_name VARCHAR(100) NOT NULL,
    location VARCHAR(100) NOT NULL,
    capacity INT CHECK (capacity > 0)
);

-- 2. Unit Table
CREATE TABLE Unit (
    unit_id INT PRIMARY KEY IDENTITY(1,1),
    unit_name VARCHAR(100) NOT NULL,
    unit_type VARCHAR(50),
    base_id INT,
    FOREIGN KEY (base_id) REFERENCES Base(base_id) ON DELETE SET NULL
);

-- 3. Personnel Table
CREATE TABLE Personnel (
    personnel_id INT PRIMARY KEY IDENTITY(1,1),
    full_name VARCHAR(100) NOT NULL,
    rank VARCHAR(50),
    role_type VARCHAR(20) CHECK (role_type IN ('Officer', 'Soldier')),
    unit_id INT,
    base_id INT,
    FOREIGN KEY (unit_id) REFERENCES Unit(unit_id),
    FOREIGN KEY (base_id) REFERENCES Base(base_id)
);

-- 4. Equipment Table
CREATE TABLE Equipment (
    equipment_id INT PRIMARY KEY IDENTITY(1,1),
    equipment_name VARCHAR(100) NOT NULL,
    status VARCHAR(50) DEFAULT 'Serviceable',
    base_id INT,
    unit_id INT,
    FOREIGN KEY (base_id) REFERENCES Base(base_id),
    FOREIGN KEY (unit_id) REFERENCES Unit(unit_id)
);

-- 5. Supply Table
CREATE TABLE Supply (
    supply_id INT PRIMARY KEY IDENTITY(1,1),
    supply_name VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    quantity_in_stock INT DEFAULT 0,
    unit_of_measure VARCHAR(20)
);

-- 6. Convoy Table
CREATE TABLE Convoy (
    convoy_id INT PRIMARY KEY IDENTITY(1,1),
    origin_base_id INT,
    destination_base_id INT,
    departure_date DATETIME,
    arrival_date DATETIME,
    convoy_status VARCHAR(50) DEFAULT 'Scheduled',
    FOREIGN KEY (origin_base_id) REFERENCES Base(base_id),
    FOREIGN KEY (destination_base_id) REFERENCES Base(base_id)
);

-- 7. Mission Table
CREATE TABLE Mission (
    mission_id INT PRIMARY KEY IDENTITY(1,1),
    mission_name VARCHAR(100) NOT NULL,
    start_date DATE,
    end_date DATE,
    unit_id INT,
    FOREIGN KEY (unit_id) REFERENCES Unit(unit_id)
);

-- Views
GO
CREATE VIEW ActiveMissionLog AS
SELECT m.mission_id, m.mission_name, u.unit_name, b.base_name, m.start_date
FROM Mission m
JOIN Unit u ON m.unit_id = u.unit_id
JOIN Base b ON u.base_id = b.base_id
WHERE m.end_date IS NULL OR m.end_date > GETDATE();

GO
CREATE VIEW PersonnelLocation AS
SELECT p.full_name, p.rank, u.unit_name, b.base_name, b.location
FROM Personnel p
LEFT JOIN Unit u ON p.unit_id = u.unit_id
LEFT JOIN Base b ON p.base_id = b.base_id;

-- Procedures
GO

CREATE PROCEDURE Transfer_Personnel 
    @p_id INT,
    @new_unit_id INT,
    @new_base_id INT
AS
BEGIN
    UPDATE Personnel
    SET unit_id = @new_unit_id, base_id = @new_base_id
    WHERE personnel_id = @p_id;
END;

GO

-- Triggers
GO
CREATE TABLE ConvoyLog (
    log_id INT PRIMARY KEY IDENTITY(1,1),
    convoy_id INT,
    update_time DATETIME DEFAULT GETDATE(),
    message VARCHAR(255)
);

GO
CREATE TRIGGER Check_Convoy_Status
ON Convoy
AFTER UPDATE
AS
BEGIN
    IF UPDATE(convoy_status)
    BEGIN
        INSERT INTO ConvoyLog (convoy_id, message)
        SELECT i.convoy_id, 'Status changed to ' + i.convoy_status
        FROM inserted i;
    END
END;
