
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

app.use(cors());
app.use(cors({ origin: process.env.CLIENT_URL || true }));
app.use(express.json());
app.param("id", (req, res, next, id) => {
    if (!/^[1-9]\d*$/.test(id)) {
        return res.status(404).json({ error: "Attendance record not found." });
    }
    next();
});
const allowedStatuses = ["Present", "Late", "Absent", "Excused"];

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Online Student Attendance System API is running!"
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "Backend is working!"
    });
});

// Database connection test
app.get("/api/db-test", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT NOW() AS current_time"
        );

        res.json({
            status: "success",
            message: "Supabase database connected successfully!",
            database_time: result.rows[0].current_time
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Database connection failed."
        });
    }
});

// Get attendance records with search and filters
app.get("/api/attendance", async (req, res) => {
    try {
        const { search, status, date } = req.query;

        const result = await pool.query(
            `SELECT
                ar.attendance_id,
                ar.session_id,
                ar.section_id,
                ar.student_id,
                st.student_number,
                st.first_name,
                st.last_name,
                sec.section_code,
                ats.attendance_date,
                ar.attendance_status,
                ar.remarks,
                ar.recorded_at
             FROM attendance_records ar
             JOIN students st
                ON ar.student_id = st.student_id
             JOIN sections sec
                ON ar.section_id = sec.section_id
             JOIN attendance_sessions ats
                ON ar.session_id = ats.session_id
             WHERE ($1::text IS NULL OR
                    st.student_number ILIKE '%' || $1 || '%' OR
                    st.first_name ILIKE '%' || $1 || '%' OR
                    st.last_name ILIKE '%' || $1 || '%')
               AND ($2::text IS NULL OR ar.attendance_status = $2)
               AND ($3::date IS NULL OR ats.attendance_date = $3::date)
             ORDER BY ats.attendance_date DESC,
                      ar.attendance_id DESC`,
            [search || null, status || null, date || null]
        );

        res.json(result.rows);

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Unable to retrieve attendance records."
        });
    }
});

// Get sessions and students for form dropdowns
// IMPORTANT: This route must be BEFORE /api/attendance/:id
app.get("/api/attendance/options", async (req, res) => {
    try {
        const [sessions, students] = await Promise.all([
            pool.query(
                `SELECT
                    ats.session_id,
                    ats.attendance_date,
                    sec.section_id,
                    sec.section_code
                 FROM attendance_sessions ats
                 JOIN sections sec
                    ON ats.section_id = sec.section_id
                 ORDER BY ats.attendance_date DESC`
            ),

            pool.query(
                `SELECT
                    st.student_id,
                    st.student_number,
                    st.first_name,
                    st.last_name,
                    sec.section_id,
                    sec.section_code
                 FROM students st
                 JOIN sections sec
                    ON st.section_id = sec.section_id
                 ORDER BY st.last_name, st.first_name`
            )
        ]);

        res.json({
            sessions: sessions.rows,
            students: students.rows
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Unable to load form options."
        });
    }
});

// Get one attendance record
app.get("/api/attendance/:id", async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT *
             FROM attendance_records
             WHERE attendance_id = $1`,
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Attendance record not found."
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Unable to retrieve attendance record."
        });
    }
});

// Add attendance record
app.post("/api/attendance", async (req, res) => {
    try {
        const {
            session_id,
            student_id,
            attendance_status,
            remarks
        } = req.body;

        if (!session_id || !student_id || !attendance_status) {
            return res.status(400).json({
                message: "Please complete all required fields."
            });
        }

        if (!allowedStatuses.includes(attendance_status)) {
            return res.status(400).json({
                message: "Invalid attendance status."
            });
        }

        const result = await pool.query(
            `INSERT INTO attendance_records
                (session_id, section_id, student_id,
                 attendance_status, remarks)
             SELECT
                ats.session_id,
                st.section_id,
                st.student_id,
                $3,
                $4
             FROM students st
             JOIN attendance_sessions ats
                ON ats.section_id = st.section_id
             WHERE ats.session_id = $1
               AND st.student_id = $2
             RETURNING *`,
            [
                session_id,
                student_id,
                attendance_status,
                remarks || null
            ]
        );

        if (result.rows.length === 0) {
            return res.status(400).json({
                message: "The selected student does not belong to the session's section."
            });
        }

        res.status(201).json({
            message: "Attendance record added successfully.",
            record: result.rows[0]
        });

    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                message: "This student already has an attendance record for this session."
            });
        }

        console.error(error.message);
        res.status(500).json({
            message: "Unable to add attendance record."
        });
    }
});

// Update attendance record
app.put("/api/attendance/:id", async (req, res) => {
    try {
        const {
            session_id,
            student_id,
            attendance_status,
            remarks
        } = req.body;

        if (!session_id || !student_id || !attendance_status) {
            return res.status(400).json({
                message: "Please complete all required fields."
            });
        }

        if (!allowedStatuses.includes(attendance_status)) {
            return res.status(400).json({
                message: "Invalid attendance status."
            });
        }

        const result = await pool.query(
            `UPDATE attendance_records ar
             SET session_id = $2,
                 section_id = st.section_id,
                 student_id = $3,
                 attendance_status = $4,
                 remarks = $5
             FROM students st, attendance_sessions ats
             WHERE ar.attendance_id = $1
               AND st.student_id = $3
               AND ats.session_id = $2
               AND st.section_id = ats.section_id
             RETURNING ar.*`,
            [
                req.params.id,
                session_id,
                student_id,
                attendance_status,
                remarks || null
            ]
        );

        if (result.rows.length === 0) {
            return res.status(400).json({
                message: "Record not found or the selected student and session have different sections."
            });
        }

        res.json({
            message: "Attendance record updated successfully.",
            record: result.rows[0]
        });

    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                message: "This student already has an attendance record for this session."
            });
        }

        console.error(error.message);
        res.status(500).json({
            message: "Unable to update attendance record."
        });
    }
});

// Delete attendance record
app.delete("/api/attendance/:id", async (req, res) => {
    try {
        const result = await pool.query(
            `DELETE FROM attendance_records
             WHERE attendance_id = $1
             RETURNING attendance_id`,
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Attendance record not found."
            });
        }

        res.json({
            message: "Attendance record deleted successfully."
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Unable to delete attendance record."
        });
    }
});

// Start server
if (require.main === module) {
      app.listen(PORT, () => console.log("Server running on port " + PORT));
}
module.exports = app;