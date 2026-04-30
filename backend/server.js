require('dotenv').config();
const express = require('express');
const sql = require('mssql');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    options: {
        encrypt: false, // Updated for local development
        trustServerCertificate: true 
    }
};

// Connect to SQL Server
sql.connect(dbConfig).then(pool => {
    console.log('Connected to SQL Server');
}).catch(err => {
    console.error('Database Connection Failed!', err);
});

// --- Routes ---

// Get all bases
app.get('/api/bases', async (req, res) => {
    try {
        const result = await sql.query('SELECT * FROM Base');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// Get personnel with their locations (View)
app.get('/api/personnel-locations', async (req, res) => {
    try {
        const result = await sql.query('SELECT * FROM PersonnelLocation');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// Transfer Personnel (Procedure)
app.post('/api/personnel/transfer', async (req, res) => {
    const { personnel_id, new_unit_id, new_base_id } = req.body;
    try {
        const pool = await sql.connect(dbConfig);
        await pool.request()
            .input('p_id', sql.Int, personnel_id)
            .input('new_unit_id', sql.Int, new_unit_id)
            .input('new_base_id', sql.Int, new_base_id)
            .execute('Transfer_Personnel');
        res.json({ message: 'Transfer successful' });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// Get Missions (Active View)
app.get('/api/missions/active', async (req, res) => {
    try {
        const result = await sql.query('SELECT * FROM ActiveMissionLog');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// Get Supplies
app.get('/api/supplies', async (req, res) => {
    try {
        const result = await sql.query('SELECT * FROM Supply');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
