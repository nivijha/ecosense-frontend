const express = require("express");
const path = require("path");

const app = express();

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/login", (req, res) => res.render("login"));
app.get("/device-pair", (req, res) => res.render("device-pair"));

app.get("/dashboard", (req, res) => res.render("dashboard"));
app.get("/monitoring", (req, res) => res.render("monitoring"));
app.get("/orders", (req, res) => res.render("orders"));
app.get("/profile", (req, res) => res.render("profile"));

// Default
app.get("/", (req, res) => res.redirect("/login"));

app.listen(3000, () => {
  console.log("Frontend running on http://localhost:3000");
});
