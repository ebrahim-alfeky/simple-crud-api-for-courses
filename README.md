# 📚 Courses API (Node.js)

A simple RESTful API built using **Express.js** and **Node.js** for managing courses.
The project demonstrates CRUD operations with data stored in a local JSON file.

---

## 🚀 Features

* Get all courses
* Search courses by name
* Get a single course by ID
* Add a new course
* Update existing course
* Delete a course
* Error handling for invalid routes and inputs

---

## 🛠️ Technologies Used

* Node.js
* Express.js
* Morgan
* File System (`fs.promises`) for data storage

---

## 📁 Project Structure

```
project/
│
├── index.js        # Main server file
├── functions.js    # Business logic (controllers)
├── utilis.js       # File operations (read/write JSON)
├── courses.json    # Database (mock data)
└── package.json
```

---

## ⚙️ Installation & Setup

1. Clone the repository:

```bash
git clone <repo-url>
```

2. Navigate to project folder:

```bash
cd project
```

3. Install dependencies:

```bash
npm install
```

4. Run the server:

```bash
node index.js
```

📌 Server will run on:

```
http://localhost:3000
```

---

## 📡 API Endpoints

### 🏠 Home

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

### 📋 Get All Courses

```
GET /courses
```

---

### 🔍 Search Courses

```
GET /courses/search?name=js
```

---

### 📄 Get Course By ID

```
GET /courses/:courseID
```

---

### ➕ Add New Course

```
POST /courses
```

Body:

```json
{
  "name": "new course",
  "hours": 20,
  "price": 500
}
```

---

### ✏️ Update Course

```
PATCH /courses/:courseID
```

---

### ❌ Delete Course

```
DELETE /courses/:courseID
```

---

## 🧠 How It Works

* Data is stored in `courses.json` as a simple database.
* `utilis.js` handles:

  * Reading data (`getCourses`)
  * Writing data (`saveCourses`)
* `functions.js` يحتوي على كل الـ logic:

  * Validation
  * Filtering
  * Updating
* `index.js` بيربط كل ده مع routes باستخدام Express.

---

## ⚠️ Error Handling

* 400 → Bad Request (invalid input)
* 404 → Not Found (course أو route)
* 500 → Internal Server Error

---

## 🧪 Sample Data

The project starts with predefined courses like:

* JavaScript
* CSS
* HTML
* Node.js
* React
* Angular
* Python

---

## 💡 Future Improvements

* استخدام Database زي MongoDB بدل JSON
* إضافة Authentication
* Pagination & Sorting
* تحسين Validation باستخدام مكتبات زي Joi

---

## 👨‍💻 Author

Developed by **Ebrahim Al Feky**

---

## 📌 Notes

* المشروع مناسب للتعلم وفهم:

  * REST APIs
  * CRUD Operations
  * File handling في Node.js
* يفضل استخدام Postman أو Thunder Client لاختبار الـ APIs

---
