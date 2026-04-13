const express = require("express")
const router = express.Router()
const courseController = require("../controllers/courses.controller")

router.route('/')
            .get(courseController.list)
            .post(courseController.add)

router.route('/search')
            .get(courseController.search)

router.route('/:courseID')
            .get(courseController.fiindOne)
            .patch(courseController.patch)
            .delete(courseController.delete)


module.exports = router