const express = require("express");
const mysql = require("mysql2");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const PORT = process.env.PORT || 3000;

// =========================
// MySQL Connection
// =========================
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect(err => {
    if (err) {
        console.log("❌ Database connection failed");
    } else {
        console.log("✅ MySQL Connected");
    }
});

// =========================
// 1️⃣ GET ALL PRODUCTS
// =========================
app.get("/products", (req, res) => {
    const sql = "SELECT * FROM shop1";
    db.query(sql, (err, result) => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(result);
        }
    });
});

// =========================
// 2️⃣ ADD PRODUCT  (CHANGED ✔)
// =========================
app.post("/products", (req, res) => {
    const {
        product_name,
        category,
        brand,
        description,
        price,
        discount,
        quantity
    } = req.body;

    const sql = `
        INSERT INTO shop1
        (product_name, category, brand, description, price, discount, quantity)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [product_name, category, brand, description, price, discount, quantity],
        err => {
            if (err) {
                res.status(500).json(err);
            } else {
                res.json({ message: "✅ Product Added Successfully" });
            }
        }
    );
});

// =========================
// 3️⃣ DELETE PRODUCT
// =========================
app.delete("/products/:id", (req, res) => {
    const sql = "DELETE FROM shop1 WHERE product_id = ?";

    db.query(sql, [req.params.id], err => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json({ message: "🗑️ Product Deleted Successfully" });
        }
    });
});

// =========================
// 4️⃣ UPDATE PRODUCT
// =========================
app.put("/products/:id", (req, res) => {
    const { price, quantity } = req.body;

    const sql =
        "UPDATE shop1 SET price = ?, quantity = ? WHERE product_id = ?";

    db.query(sql, [price, quantity, req.params.id], err => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json({ message: "✏️ Product Updated Successfully" });
        }
    });
});

// =========================
// START SERVER
// =========================
app.listen(PORT, () => {
    console.log(`🚀 Balaji Shop server running on port ${PORT}`);
});