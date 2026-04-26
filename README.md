# 📚 Assignment Management System

A fullstack web application that enables faculty to upload assignments (with PDFs) and students to view them in an organized way based on year, semester, and class.

---

## 🚀 Live Demo

👉 https://assignment-management-portal.netlify.app

---

## 🎯 Features

### 👨‍🏫 Faculty

* Add assignments with details
* Upload PDF files
* Automatic storage in cloud (Supabase Storage)

### 👨‍🎓 Students

* View assignments easily
* Filter by:

  * Year
  * Semester
  * Class
* Open/download assignment PDFs

---

## 🛠️ Tech Stack

### Frontend

* React.js
* JavaScript
* HTML5 & CSS3

### Backend (BaaS)

* Supabase (PostgreSQL Database)
* Supabase Storage (for PDF uploads)
* Supabase APIs

### Deployment

* Netlify (CI/CD with GitHub)

---

## 🗄️ Database Structure

**Table: assignments**

| Column   | Type |
| -------- | ---- |
| id       | int  |
| year     | text |
| semester | text |
| subject  | text |
| type     | text |
| class    | text |
| deadline | text |
| pdf_url  | text |

---

## 🔐 Security

* Row Level Security (RLS) enabled
* Policies configured for:

  * Insert (Faculty uploads)
  * Select (Students view)

---

## 📂 Project Structure

```text
src/
 ├── components/
 │    ├── AssignmentCard.js
 │    ├── AssignmentForm.js
 │    └── Navbar.js
 │
 ├── pages/
 │    ├── FacultyPage.js
 │    ├── StudentPage.js
 │    └── RoleSelection.js
 │
 ├── supabaseClient.js
 └── App.js
```

---

## ▶️ How to Run Locally

1. Clone the repository

```bash
git clone https://github.com/koayush1310/assignment-manager.git
```

2. Install dependencies

```bash
npm install
```

3. Add environment variables

Create a `.env` file:

```env
REACT_APP_SUPABASE_URL=your_url
REACT_APP_SUPABASE_ANON_KEY=your_key
```

4. Start the project

```bash
npm start
```

---

## 📦 Deployment

* Connected GitHub repository to Netlify
* Automatic deployment on push
* Production build using:

```bash
npm run build
```

---

## 🔮 Future Enhancements

* User authentication (Faculty login)
* Notifications for deadlines
* Assignment submission system
* Admin dashboard
* Mobile responsiveness

---

## 👨‍💻 Author

Ayush

---

## ⭐ Note

This project demonstrates a complete **fullstack implementation using React + Supabase**, including file storage and real-time data handling.

---
