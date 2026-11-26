# 📝 To-Do List Application

A simple and responsive full-stack To-Do List application built using **React.js, Java Spring Boot, and MongoDB**.

This project helps users manage their daily tasks efficiently by allowing them to create, view, update, delete, and track their tasks.

## 🚀 Features

- ➕ Add new tasks
- 📋 View all tasks
- ✏️ Edit existing tasks
- 🗑️ Delete tasks
- ✅ Mark tasks as completed or pending
- 🔍 Filter tasks by All, Pending, and Completed
- 📊 Display total, pending, and completed task counts
- 💾 Store tasks permanently in MongoDB
- 📱 Responsive user interface for desktop and mobile devices

## 🛠️ Technologies Used

### Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

### Backend

- Java 21
- Spring Boot
- Spring Web
- Spring Data MongoDB
- Maven

### Database

- MongoDB Community Server

### Development Tools

- Visual Studio Code
- Git and GitHub
- MongoDB Compass

## 📁 Project Structure

```text
todo-app/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TodoForm.jsx
│   │   │   ├── TodoItem.jsx
│   │   │   └── TodoList.jsx
│   │   │
│   │   ├── services/
│   │   │   └── todoService.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/todo/backend/
│   │       │   ├── controller/
│   │       │   ├── model/
│   │       │   ├── repository/
│   │       │   ├── service/
│   │       │   └── BackendApplication.java
│   │       │
│   │       └── resources/
│   │           └── application.properties
│   │
│   ├── pom.xml
│   └── mvnw
│
└── README.md
```

## ⚙️ Prerequisites

Make sure you have installed:

- [Java JDK 21](https://adoptium.net/)
- [Node.js (LTS)](https://nodejs.org/)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community)
- [MongoDB Compass](https://www.mongodb.com/try/download/compass)
- [Visual Studio Code](https://code.visualstudio.com/)
- Git

## 📥 Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/todo-app.git
```

Navigate into the project:

```bash
cd todo-app
```

### 2. Configure MongoDB

Make sure your local MongoDB service is running.

The default connection URL is:

```text
mongodb://localhost:27017/tododb
```

The database and collection will be created automatically when the first task is saved.

### 3. Start the Backend

Open a terminal and navigate to the backend directory:

```bash
cd backend
```

Run Spring Boot using Maven Wrapper on Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

The backend will start at:

```text
http://localhost:8080
```

### 4. Start the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

## 🔗 REST API Endpoints

The backend provides the following REST APIs:

| HTTP Method | Endpoint          | Description        |
| ----------- | ----------------- | ------------------ |
| GET         | `/api/todos`      | Retrieve all tasks |
| POST        | `/api/todos`      | Create a new task  |
| PUT         | `/api/todos/{id}` | Update a task      |
| DELETE      | `/api/todos/{id}` | Delete a task      |

### Example: Create a Task

**POST** `/api/todos`

Request body:

```json
{
  "title": "Learn Spring Boot"
}
```

## 🗄️ Database Structure

**Database:** `tododb`

**Collection:** `todos`

Example document:

```json
{
  "_id": "673ab123456789",
  "title": "Learn React",
  "completed": false,
  "createdAt": "2026-11-26T19:00:00"
}
```

## 🧠 What I Learned

Through this project, I am learning and practicing:

- Building user interfaces with React.
- Understanding React components, props, and hooks.
- Developing REST APIs using Java Spring Boot.
- Connecting Java applications with MongoDB.
- Performing CRUD operations.
- Connecting frontend and backend using Axios.
- Managing projects using Git and GitHub.
- Understanding full-stack application architecture.

## 🔮 Future Improvements

- [ ] User registration and login
- [ ] Individual task lists for different users
- [ ] Password encryption and authentication
- [ ] Task deadlines and reminders
- [ ] Task priority management
- [ ] Search functionality
- [ ] Shared task lists
- [ ] Cloud deployment

## 👨‍💻 Author

**Your Name**

GitHub: [Your GitHub Profile](https://github.com/YOUR_USERNAME)

---

⭐ If you find this project useful, consider giving it a star!

**Built with ❤️ using React, Java Spring Boot, and MongoDB.**
