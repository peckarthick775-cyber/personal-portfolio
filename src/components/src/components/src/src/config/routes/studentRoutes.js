
const express = require("express");
const db = require("../config/db");

const router = express.Router();

// 1. REGISTER STUDENT
router.post("/", async (req, res) => {
    try {
        const { name, roll_no, email, department, year } = req.body;

        if (
            !name?.trim() ||
            !roll_no?.trim() ||
            !email?.trim() ||
            !department?.trim() ||
            year === undefined
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                message: "Invalid email"
            });
        }

        if (
            !Number.isInteger(Number(year)) ||
            Number(year) < 1 ||
            Number(year) > 4
        ) {
            return res.status(400).json({
                message: "Year must be between 1 and 4"
            });
        }

        const sql = `
            INSERT INTO students
            (name, roll_no, email, department, year)
            VALUES (?, ?, ?, ?, ?)
        `;

        const [result] = await db.execute(sql, [
            name.trim(),
            roll_no.trim(),
            email.trim(),
            department.trim(),
            Number(year)
        ]);

        res.status(201).json({
            message: "Student registered successfully",
            id: result.insertId
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Roll number or email already exists"
            });
        }

        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});


// 2. RETRIEVE ALL STUDENTS
router.get("/", async (req, res) => {
    try {
        const [rows] = await db.execute(
            "SELECT * FROM students"
        );

        res.status(200).json(rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});


// 3. RETRIEVE STUDENT BY ID
router.get("/:id", async (req, res) => {
    try {
        const [rows] = await db.execute(
            "SELECT * FROM students WHERE id = ?",
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});


// 4. UPDATE STUDENT
router.put("/:id", async (req, res) => {
    try {
        const { name, roll_no, email, department, year } = req.body;

        if (
            !name?.trim() ||
            !roll_no?.trim() ||
            !email?.trim() ||
            !department?.trim() ||
            year === undefined
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                message: "Invalid email"
            });
        }

        if (
            !Number.isInteger(Number(year)) ||
            Number(year) < 1 ||
            Number(year) > 4
        ) {
            return res.status(400).json({
                message: "Year must be between 1 and 4"
            });
        }

        const sql = `
            UPDATE students
            SET name = ?, roll_no = ?, email = ?,
                department = ?, year = ?
            WHERE id = ?
        `;

        const [result] = await db.execute(sql, [
            name.trim(),
            roll_no.trim(),
            email.trim(),
            department.trim(),
            Number(year),
            req.params.id
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully"
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Roll number or email already exists"
            });
        }

        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});


// 5. DELETE STUDENT
router.delete("/:id", async (req, res) => {
    try {
        const [result] = await db.execute(
            "DELETE FROM students WHERE id = ?",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;

