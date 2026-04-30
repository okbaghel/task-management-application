#  Team Task Manager

A full-stack web application that allows teams to manage projects, assign tasks, and track progress with role-based access control (Admin/Member).
---


##  Demo Video

[https://your-demo-video-link](https://www.loom.com/share/04939602308a4a98a0c2d0549a989ecd)

---

##  Tech Stack

### Frontend

* Next.js 14
* Tailwind CSS

### Backend

* Node.js
* Express.js

### Database

* MongoDB

### Authentication

* JWT (JSON Web Token)

### Deployment

* Railway (Backend)
* Vercel (Frontend)

---

##  Features

###  Authentication

* User Signup & Login
* Secure JWT-based authentication

###  Project Management

* Create projects
* Admin can add/remove members
* Members can view assigned projects

###  Task Management

* Create tasks with title, description, due date, and priority
* Assign tasks to team members
* Update task status (To Do, In Progress, Done)

###  Dashboard

* Total tasks overview
* Tasks categorized by status
* Tasks per user
* Overdue tasks tracking

###  Role-Based Access Control

* **Admin:** Full control over projects and tasks
* **Member:** Can view and update assigned tasks only

---




##  Setup Instructions

### 1. Clone the Repository

git clone [https://github.com/your-username/your-repo-name.git](https://github.com/okbaghel/task-management-application.git)

---

### 2. Install Dependencies


npm install



---

### 3. Add Environment Variables

Create `.env` files in both backend and frontend folders and add the variables as shown above.

---

### 4. Run Backend


npm run dev

---

### 5. Run Frontend


npm run dev

---

##  API Endpoints

### Auth

POST /api/auth/register
POST /api/auth/login

### Projects

GET /api/projects
POST /api/projects
PUT /api/projects/:id
DELETE /api/projects/:id

### Tasks

GET /api/tasks
POST /api/tasks
PUT /api/tasks/:id
DELETE /api/tasks/:id

---

##  Key Learnings

* Implemented secure JWT authentication
* Designed role-based access control system
* Built RESTful APIs with proper structure
* Managed relationships between users, projects, and tasks
* Handled real-world deployment using Railway and Vercel

---

##  Future Improvements

* Real-time updates using WebSockets
* Notifications system
* File attachments in tasks
* Activity logs for better tracking

