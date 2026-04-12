// index.js
const express = require("express");
const morgan = require('morgan');
const functions = require("./functions.js")
const app = express();

app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        success: true, 
        message: "Welcome to home page" 
    });
});

// GET ALL COURSES
app.get("/courses", functions.list);

// SEARCH BY NAME
app.get("/courses/search", functions.search);

// ADD NEW COURSE
app.post("/courses", functions.add);

// GET ONE BY ID
app.get("/courses/:courseID", functions.fiindOne)

// UPDATE COURSE
app.patch("/courses/:courseID", functions.patch)

// DELETE COURSE
app.delete("/courses/:courseID", functions.delete)

// --- [Error Handling] ---
app.use((req, res) => {
    res.status(404).json({ 
        success: false, 
        message: "Route Not Found" 
    });
});

app.listen(3000, () => {
    console.log(`Server running at port 3000`);
});