//import express module
const express = require("express");
//create express app
const app = express();
//define port number
const PORT = 3000;

// Configure EJS as the template engine
app.set("view engine", "ejs");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// GET route - Display registration page
app.get("/", (req, res) => {
    res.render("index");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

//POST route - Handle form submission
app.post("/submit", (req, res) => {

    const { name, email, course } = req.body;

    res.render("success", {
        name: name,
        email: email,
        course: course
    });

});

