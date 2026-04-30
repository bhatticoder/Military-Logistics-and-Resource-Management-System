const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./military.db');

db.serialize(() => {
    // Base Table
    db.run(`CREATE TABLE IF NOT EXISTS Base (
        base_id INTEGER PRIMARY KEY AUTOINCREMENT,
        base_name TEXT NOT NULL,
        location TEXT NOT NULL,
        capacity INTEGER
    )`);

    // Unit Table
    db.run(`CREATE TABLE IF NOT EXISTS Unit (
        unit_id INTEGER PRIMARY KEY AUTOINCREMENT,
        unit_name TEXT NOT NULL,
        unit_type TEXT,
        base_id INTEGER,
        FOREIGN KEY (base_id) REFERENCES Base(base_id)
    )`);

    // Personnel Table
    db.run(`CREATE TABLE IF NOT EXISTS Personnel (
        personnel_id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL,
        rank TEXT,
        role_type TEXT,
        unit_id INTEGER,
        base_id INTEGER,
        FOREIGN KEY (unit_id) REFERENCES Unit(unit_id),
        FOREIGN KEY (base_id) REFERENCES Base(base_id)
    )`);

    // Supply Table
    db.run(`CREATE TABLE IF NOT EXISTS Supply (
        supply_id INTEGER PRIMARY KEY AUTOINCREMENT,
        supply_name TEXT NOT NULL,
        category TEXT,
        quantity_in_stock INTEGER DEFAULT 0,
        unit_of_measure TEXT
    )`);

    // Mission Table
    db.run(`CREATE TABLE IF NOT EXISTS Mission (
        mission_id INTEGER PRIMARY KEY AUTOINCREMENT,
        mission_name TEXT NOT NULL,
        start_date TEXT,
        end_date TEXT,
        unit_id INTEGER,
        FOREIGN KEY (unit_id) REFERENCES Unit(unit_id)
    )`);

    // Seed Data if empty
    db.get("SELECT COUNT(*) as count FROM Base", (err, row) => {
        if (row.count === 0) {
            db.run(`INSERT INTO Base (base_name, location, capacity) VALUES 
                ('Fort Eagle', 'Islamabad', 5000),
                ('Desert Fox Outpost', 'Thar Desert', 1200),
                ('Coastal Guard HQ', 'Karachi', 3500),
                ('Mountain Watch', 'Skardu', 800),
                ('Border Shield', 'Quetta', 2500),
                ('Central Command', 'Lahore', 6000),
                ('Aviation Hub', 'Sargodha', 3000),
                ('Western Gate', 'Peshawar', 2800),
                ('Northern Bastion', 'Gilgit', 1500)`);

            db.run(`INSERT INTO Unit (unit_name, unit_type, base_id) VALUES
                ('1st Infantry Div', 'Infantry', 1),
                ('12th Armored Reg', 'Armored', 2),
                ('Special Services Group', 'Special Forces', 1),
                ('Coastal Artillery', 'Artillery', 3),
                ('High Altitude Rangers', 'Mountain Infantry', 4),
                ('Signals Corps', 'Communication', 6)`);

            db.run(`INSERT INTO Personnel (full_name, rank, role_type, unit_id, base_id) VALUES
                ('Mudassir Bhatti', 'Major', 'Officer', 1, 1),
                ('Asim Niazi', 'Captain', 'Officer', 3, 1),
                ('Sarah Khan', 'Lieutenant', 'Officer', 5, 4),
                ('Ahmed Shah', 'Havildar', 'Soldier', 1, 1),
                ('Zain Ali', 'Sepoy', 'Soldier', 2, 2),
                ('Fatima Jinnah', 'Major', 'Officer', 6, 6)`);

            db.run(`INSERT INTO Supply (supply_name, category, quantity_in_stock, unit_of_measure) VALUES
                ('Standard Ammo (5.56mm)', 'Ammunition', 500000, 'rounds'),
                ('MRE Packets', 'Food', 15000, 'boxes'),
                ('JP-8 Fuel', 'Fuel', 100000, 'liters'),
                ('Medical Kits', 'Medical', 2000, 'kits'),
                ('Uniform Sets', 'Clothing', 5000, 'sets')`);

            db.run(`INSERT INTO Mission (mission_name, start_date, unit_id) VALUES
                ('Operation Zarb-e-Azb', '2025-01-01', 1),
                ('Border Patrol 2026', '2026-04-15', 5),
                ('Thar Exercise', '2026-05-10', 2)`);
        }
    });
});

module.exports = db;
