const express = require("express")
const router = express.Router()
const courseController = require("../controllers/courses.controller")
const validition = require("../middlewares/validation.middleware")
router.route('/')
            .get(courseController.list)
            .post(validition.addCourseValidator, courseController.add)
            // .post(validition.validation(), courseController.add)


router.route('/search')
            .get(courseController.search)

router.route('/:courseID')
            .get(courseController.fiindOne)
            .patch(validition.updateCourseValidator, courseController.patch)
            .delete(courseController.delete)


module.exports = router