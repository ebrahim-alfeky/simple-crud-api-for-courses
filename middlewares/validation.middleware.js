const { body, param, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array().map(err => ({ field: err.path, message: err.msg }))
        });
    }
    next();
};

const addCourseValidator = [
    body('name')
        .notEmpty()
        .withMessage("Name is required")
        .isString()
        .withMessage("Name must be a string"),
    body('hours')
        .isNumeric()
        .withMessage("Hours must be a number")
        .custom(val => val > 0)
        .withMessage("Hours must be positive"),
    body('price')
        .isNumeric()
        .withMessage("Price must be a number")
        .custom(val => val > 0)
        .withMessage("Price must be positive"),
    handleValidationErrors
];

const updateCourseValidator = [
    param('courseID')
        .isNumeric()
        .withMessage("Invalid Course ID format"),
    body('name')    
        .optional()
        .isString()
        .withMessage("Name must be a string"),
    body('hours')
        .optional()
        .isNumeric()
        .custom(val => val > 0)
        .withMessage("Hours must be positive"),
    body('price')
        .optional()
        .isNumeric()
        .custom(val => val > 0)
        .withMessage("Price must be positive"),
    handleValidationErrors
];

exports.addCourseValidator = addCourseValidator
exports.updateCourseValidator = updateCourseValidator


// onther way to handel add
exports.validation = ()=>{
    return [body('name')
        .notEmpty()
        .withMessage("Name is required")
        .isString()
        .withMessage("Name must be a string"),
    body('hours')
        .isNumeric()
        .withMessage("Hours must be a number")
        .custom(val => val > 0)
        .withMessage("Hours must be positive"),
    body('price')
        .isNumeric()
        .withMessage("Price must be a number")
        .custom(val => val > 0)
        .withMessage("Price must be positive"),
];
}
/**
 add this in controller 
 const errors = validationResult(req); 
if (!errors.isEmpty()) {
    return res.status(400).json({ ... }); 
}
 */