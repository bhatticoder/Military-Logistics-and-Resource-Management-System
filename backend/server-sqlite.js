const express = require('express');
const cors = require('cors');
const db = require('./sqlite-db');

const app = express();
app.use(express.json());
app.use(cors());

// --- SQLite Helper ---
const all = (query, params = []) => {
    return new Promise((resolve, reject) => {
        db.all(query, params, (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
        });
    });
};

const run = (query, params = []) => {
    return new Promise((resolve, reject) => {
        db.run(query, params, function(err) {
            if (err) reject(err);
            else resolve(this);
        });
    });
};

// --- Raw SQL Query Endpoint (The "Everything" tool) ---
app.post('/api/raw-query', async (req, res) => {
    const { query } = req.body;
    const lowerQuery = query.trim().toLowerCase();
    
    try {
        if (lowerQuery.startsWith('select') || lowerQuery.startsWith('with') || lowerQuery.startsWith('pragma') || lowerQuery.startsWith('show')) {
            const rows = await all(query);
            res.json(rows);
        } else {
            const result = await run(query);
            res.json({ 
                success: true, 
                changes: result.changes, 
                lastID: result.lastID,
                message: "Query executed successfully" 
            });
        }
    } catch (err) {
        res.status(400).send(err.message);
    }
});

// --- Pre-defined Routes (for UI quick-load) ---
app.get('/api/metadata/tables', async (req, res) => {
    try {
        const rows = await all("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';");
        res.json(rows.map(r => r.name));
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.get('/api/metadata/columns/:table', async (req, res) => {
    try {
        const rows = await all(`PRAGMA table_info(${req.params.table})`);
        res.json(rows.map(r => ({
            name: r.name,
            type: r.type,
            pk: r.pk === 1
        })));
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.get('/api/dynamic/:table', async (req, res) => {
    try {
        const rows = await all(`SELECT * FROM ${req.params.table}`);
        res.json(rows);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.post('/api/dynamic/:table', async (req, res) => {
    const { table } = req.params;
    const body = req.body;
    const columns = Object.keys(body).join(', ');
    const placeholders = Object.keys(body).map(() => '?').join(', ');
    const values = Object.values(body);
    
    try {
        const result = await run(`INSERT INTO ${table} (${columns}) VALUES (${placeholders})`, values);
        res.json({ success: true, lastID: result.lastID });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.delete('/api/dynamic/:table/:idCol/:id', async (req, res) => {
    try {
        await run(`DELETE FROM ${req.params.table} WHERE ${req.params.idCol} = ?`, [req.params.id]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.get('/api/bases', async (req, res) => {
    try {
        const rows = await all('SELECT * FROM Base');
        res.json(rows);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.get('/api/personnel-locations', async (req, res) => {
    try {
        const query = `
            SELECT p.personnel_id, p.full_name, p.rank, u.unit_name, b.base_name, b.location
            FROM Personnel p
            LEFT JOIN Unit u ON p.unit_id = u.unit_id
            LEFT JOIN Base b ON p.base_id = b.base_id
        `;
        const rows = await all(query);
        res.json(rows);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.post('/api/personnel/transfer', async (req, res) => {
    const { personnel_id, new_unit_id, new_base_id } = req.body;
    try {
        await run('UPDATE Personnel SET unit_id = ?, base_id = ? WHERE personnel_id = ?', 
                 [new_unit_id, new_base_id, personnel_id]);
        res.json({ message: 'Transfer successful' });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.get('/api/missions/active', async (req, res) => {
    try {
        const query = `
            SELECT m.mission_id, m.mission_name, u.unit_name, b.base_name, m.start_date
            FROM Mission m
            JOIN Unit u ON m.unit_id = u.unit_id
            JOIN Base b ON u.base_id = b.base_id
            WHERE m.end_date IS NULL OR m.end_date > date('now')
        `;
        const rows = await all(query);
        res.json(rows);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// --- Dynamic Metadata Endpoints ---

// Get all tables in the database
app.get('/api/metadata/tables', async (req, res) => {
    try {
        const rows = await all("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'");
        res.json(rows.map(r => r.name));
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// Get columns for a specific table
app.get('/api/metadata/columns/:table', async (req, res) => {
    try {
        const rows = await all(`PRAGMA table_info(${req.params.table})`);
        res.json(rows);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// Generic endpoint to get data from ANY table
app.get('/api/dynamic/:table', async (req, res) => {
    try {
        const rows = await all(`SELECT * FROM ${req.params.table}`);
        res.json(rows);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// --- Advanced Logic: Joins & Views for Frontend ---
app.get('/api/reports/personnel-location', async (req, res) => {
    try {
        const query = `
            SELECT p.personnel_id, p.full_name, p.rank, u.unit_name, b.base_name, b.location as base_location
            FROM Personnel p
            LEFT JOIN Unit u ON p.unit_id = u.unit_id
            LEFT JOIN Base b ON p.base_id = b.base_id
        `;
        const rows = await all(query);
        res.json(rows);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.get('/api/reports/active-missions', async (req, res) => {
    try {
        const query = `
            SELECT m.mission_id, m.mission_name, u.unit_name, b.base_name, m.start_date
            FROM Mission m
            JOIN Unit u ON m.unit_id = u.unit_id
            JOIN Base b ON u.base_id = b.base_id
            WHERE m.end_date IS NULL OR m.end_date > date('now')
        `;
        const rows = await all(query);
        res.json(rows);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Ultimate Full-Control Server (SQLite) running on port ${PORT}`);
});
