const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./sqlite.db');

const initialTables = [
    `CREATE TABLE IF NOT EXISTS Base (
        base_id INTEGER PRIMARY KEY AUTOINCREMENT,
        base_name TEXT NOT NULL,
        location TEXT NOT NULL,
        capacity INTEGER
    )`,
    `CREATE TABLE IF NOT EXISTS Unit (
        unit_id INTEGER PRIMARY KEY AUTOINCREMENT,
        unit_name TEXT NOT NULL,
        base_id INTEGER,
        specialization TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS Personnel (
        personnel_id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL,
        rank TEXT,
        unit_id INTEGER,
        base_id INTEGER
    )`,
    `CREATE TABLE IF NOT EXISTS Supply (
        supply_id INTEGER PRIMARY KEY AUTOINCREMENT,
        supply_name TEXT NOT NULL,
        category TEXT,
        quantity_in_stock INTEGER
    )`,
    `CREATE TABLE IF NOT EXISTS Equipment (
        equipment_id INTEGER PRIMARY KEY AUTOINCREMENT,
        equipment_name TEXT NOT NULL,
        status TEXT,
        unit_id INTEGER
    )`,
    `CREATE TABLE IF NOT EXISTS Convoy (
        convoy_id INTEGER PRIMARY KEY AUTOINCREMENT,
        origin_base_id INTEGER,
        destination_base_id INTEGER,
        status TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS Mission (
        mission_id INTEGER PRIMARY KEY AUTOINCREMENT,
        mission_name TEXT NOT NULL,
        unit_id INTEGER,
        start_date DATE,
        end_date DATE
    )`,
    `CREATE TABLE IF NOT EXISTS Maintenance_Logs (
        log_id INTEGER PRIMARY KEY AUTOINCREMENT,
        equipment_id INTEGER,
        maintenance_date DATE,
        details TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS Resource_Audit (
        audit_id INTEGER PRIMARY KEY AUTOINCREMENT,
        table_name TEXT,
        action TEXT,
        action_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`
];

const seedData = [
    "INSERT INTO Base (base_name, location, capacity) VALUES ('Chaklala Airbase', 'Rawalpindi', 5000)",
    "INSERT INTO Base (base_name, location, capacity) VALUES ('Malir Cantt', 'Karachi', 8000)",
    "INSERT INTO Base (base_name, location, capacity) VALUES ('Pano Akil Cantt', 'Sukkur', 4000)",
    "INSERT INTO Personnel (full_name, rank, unit_id, base_id) VALUES ('Arshad Nadeem', 'Major', 1, 1)",
    "INSERT INTO Personnel (full_name, rank, unit_id, base_id) VALUES ('Fawad Khan', 'Captain', 2, 2)",
    "INSERT INTO Mission (mission_name, unit_id, start_date) VALUES ('Zarb-e-Azb', 1, '2024-01-01')"
];

db.serialize(() => {
    initialTables.forEach(query => db.run(query));
    seedData.forEach(query => db.run(query).on('error', () => {}));
    console.log("Database Scalability Initialized with 9 Core Tables and Pakistani Data.");
});

db.close();
