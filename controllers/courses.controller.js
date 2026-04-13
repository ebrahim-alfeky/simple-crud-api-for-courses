// controllers/courses.controller.js
const { validationResult } = require("express-validator");
const fileOperation = require("../utils/fileOperation")

exports.list  = async (req, res) => {
    try {
        const courses = await fileOperation.getCourses();
        //console.log(courses);
        
        if (courses.length === 0) {
            return res.status(404).json({ 
                success: false, 
                message: "No courses found" 
            });
        }

        res.status(200).json({ 
            success: true, 
            count: courses.length, 
            data: courses 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: "Error fetching courses" 
        });
    }
}

exports.search = async (req, res) => {
    try {
        const { name } = req.query;
        const courses = await fileOperation.getCourses();

        if (!name) {
            return res.status(400).json({ 
                success: false, 
                message: "Search term is required" 
            });
        }

        const filteredCourses = courses.filter(c => 
            c.name.toLowerCase().includes(name.toLowerCase())
        );

        res.status(200).json({ 
            success: true, count: 
            filteredCourses.length, 
            data: filteredCourses 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: "Error during search" 
        });
    }
}

exports.fiindOne =  async (req, res) => {
    try {
        const id = parseInt(req.params.courseID)
        const courses = await fileOperation.getCourses()
        const course = courses.find(c => c.id === id);

        if (!course) {
            return res.status(404).json({ 
                success: false, 
                message: "Course not found" 
            });
        }

        res.status(200).json({ 
            success: true, 
            data: course 
        });

    } catch (error) {
        res.status(500).json({
            success : false,
            message : "Error fetching course"
        })
    }
}

exports.add = async (req, res) => {
    try {
        const { name, hours, price } = req.body;

        // if (!name || typeof name !== "string") {
        //     return res.status(400).json({ 
        //         success: false, 
        //         message: "Valid name is required" 
        //     });
        // }
        // if (!hours || typeof hours !== "number" || hours <= 0) {
        //     return res.status(400).json({ 
        //         success: false, 
        //         message: "Hours must be a positive number" 
        //     });
        // }
        // if (!price || typeof price !== "number" || price <= 0) {
        //     return res.status(400).json({ 
        //         success: false, 
        //         message: "Price must be a positive number" 
        //     });
        // }

        // const errors = validationResult(req)
        // if (!errors.isEmpty()) {
        //     return res.status(400).json(errors.array())
        // }

        const courses = await fileOperation.getCourses();
        // console.log(courses);
        
        const id = courses.length > 0 ? 
            Math.max(...courses.map(c => c.id)) + 1 : 
            1;
        const newCourse = { 
            id, 
            name, 
            hours, 
            price 
        };

        courses.push(newCourse);
        await fileOperation.saveCourses(courses);

        res.status(201).json({ 
            success: true, message: 
            "Course added", 
            course: newCourse 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: "Error saving course" 
        });
    }
}

const update = async (req, res) => {
    try {
        // const rawId = req.params.courseID;
        const id = parseInt(req.params.courseID);
        const { name, hours, price } = req.body;

        // if (!rawId || isNaN(rawId)) {
        //     return res.status(400).json({ 
        //         success: false, 
        //         message: "Invalid Course ID format" 
        //     });
        // }

        // const id = parseInt(rawId);
        let courses = await fileOperation.getCourses();

        const index = courses.findIndex(c => c.id === id);
        if (index === -1) {
            return res.status(404).json({ 
                success: false, 
                message: "Course not found" 
            });
        }

        // if (name !== undefined && (typeof name !== "string" || name.trim() === "")) {
        //     return res.status(400).json({ 
        //         success: false, 
        //         message: "Name must be a non-empty string" 
        //     });
        // }
        // if (hours !== undefined && (typeof hours !== "number" || hours <= 0)) {
        //     return res.status(400).json({ 
        //         success: false, 
        //         message: "Hours must be a positive number" 
        //     });
        // }
        // if (price !== undefined && (typeof price !== "number" || price <= 0)) {
        //     return res.status(400).json({ 
        //         success: false, 
        //         message: "Price must be a positive number" 
        //     });
        // }

        courses[index] = {
            ...courses[index], 
            name: name || courses[index].name,
            hours: hours || courses[index].hours,
            price: price || courses[index].price
        };

        await fileOperation.saveCourses(courses);
        
        res.status(200).json({ 
            success: true, 
            message: "Course updated successfully", 
            data: courses[index] 
        });

    } catch (error) {
        console.error("Update Error:", error);
        res.status(500).json({ 
            success: false, 
            message: "Internal server error while updating" 
        });
    }
}
exports.patch = update;

const remove = async (req, res) => {
    try {
        const rawId = req.params.courseID;

        if (!rawId || isNaN(rawId)) {
            return res.status(400).json({ 
                success: false, 
                message: "Invalid ID format. Please provide a numeric ID." 
            });
        }

        const id = parseInt(rawId);
        let courses = await fileOperation.getCourses();

        const courseExists = courses.some(c => c.id === id);
        if (!courseExists) {
            return res.status(404).json({ 
                success: false, 
                message: "Course not found" 
            });
        }

        const filteredCourses = courses.filter(c => c.id !== id);
        await fileOperation.saveCourses(filteredCourses);

        res.status(200).json({ 
            success: true, 
            message: "Course deleted successfully" 
        });

    } catch (error) {
        console.error("Delete Error:", error);
        res.status(500).json({ 
            success: false, 
            message: "Internal server error during deletion" 
        });
    }
}
exports.delete = remove
