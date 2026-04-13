// index.js
const express = require("express");
const morgan = require('morgan');
const courseRouter = require("./routers/course.router")
const app = express();

app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        success: true, 
        message: "Welcome to home page" 
    });
});

app.use("/courses", courseRouter)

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