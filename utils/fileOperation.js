const fsPromises = require("fs").promises;
const path = require("path");

const FILE_PATH = path.join(__dirname, "../models/course.model.json");
exports.getCourses = async function getCourses() {
    try {
        const data = await fsPromises.readFile(FILE_PATH, "utf-8");        
        return JSON.parse(data);
    } catch (err) {
        if (err.code === 'ENOENT') return [];
        throw err; 
    }
}

async function saveCourses(courses) {
    await fsPromises.writeFile(
        FILE_PATH,
        JSON.stringify(courses, null, 2),
        "utf-8"
    );
}

exports.saveCourses = saveCourses
