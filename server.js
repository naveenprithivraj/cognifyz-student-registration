//import express module
const express = require("express");
//create express app
const app = express();
//define port number
const PORT = 3000;
let latestRegistration = null;

// Configure EJS as the template engine
app.set("view engine", "ejs");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// GET route - Display registration page
app.get("/", (req, res) => {
    res.render("index");
});

app.get("/success", (req, res) => {
    if (!latestRegistration) {
        return res.redirect("/");
    }

    res.render("success", latestRegistration);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

//POST route - Handle form submission
app.post("/submit", (req, res) => {
    const { name, email, course } = req.body;

    let error = "";

    if (!name || !email || !course) {
        error = "All fields are required.";
    } else {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            error = "Please enter a valid email address.";
        }
    }

    const allowedCourses = [
        "Full Stack Development",
        "Web Development"
    ];

    if (!error && !allowedCourses.includes(course)) {
        error = "Invalid course selected.";
    }

    if (error) {
        return res.status(400).render("index", {
            error,
            name,
            email,
            course
        });
    }

    latestRegistration = {
    name: name.trim(),
    email: email.trim(),
    course
};

res.redirect("/success");
});



