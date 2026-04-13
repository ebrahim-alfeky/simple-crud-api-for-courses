# 📚 Course API (Node.js + Express)

## 📌 Overview

A simple **RESTful API** for managing courses using:

* **Node.js**
* **Express.js**
* **File System (JSON file as database)**

This project demonstrates CRUD operations, routing, controllers, and basic validation.

---

## 🚀 Features

* Get all courses
* Search courses by name
* Get single course by ID
* Add new course
* Update course (PATCH)
* Delete course
* Error handling (404 & 500)

---

## 📁 Project Structure

```
project/
│
├── index.js
├── controllers/
│   └── courses.controller.js
├── routers/
│   └── course.router.js
├── utils/
│   └── fileOperation.js
├── models/
│   └── course.model.json
├── middlewares/
│   └── validation.middlewares.js
└── package.json
```

---

## ⚙️ Installation

```bash
npm install
```

---

## ▶️ Run the Server

```bash
node index.js
```

Server runs on:

```
http://localhost:3000
```

---

## 📡 API Endpoints

### 🔹 Home

```
GET /
```

Response:

```json
{
  "success": true,
  "message": "Welcome to home page"
}
```

---

### 🔹 Get All Courses

```
GET /courses
```

---

### 🔹 Search Courses

```
GET /courses/search?name=js
```

---

### 🔹 Get Course by ID

```
GET /courses/:courseID
```

---

### 🔹 Add Course

```
POST /courses
```

Body:

```json
{
  "name": "Node.js",
  "hours": 50,
  "price": 2000
}
```

---

### 🔹 Update Course

```
PATCH /courses/:courseID
```

---

### 🔹 Delete Course

```
DELETE /courses/:courseID
```

---

## 🧠 Key Concepts Used

* Express Routing
* Middleware (`express.json`, `morgan`)
* Controllers pattern
* File System (fs.promises)
* Error handling
* Data validation using express-validator

---

## ⚠️ Notes

* Data is stored in a JSON file (not suitable for production)
* No authentication implemented
* IDs are auto-generated

---

## 🛠️ Future Improvements

* Add authentication (JWT)
* Use a real database (MongoDB / PostgreSQL)
* Add pagination
* Add advanced validation (Joi / Zod)

---

## 👨‍💻 Author

Ebrahim Al Feky

---
