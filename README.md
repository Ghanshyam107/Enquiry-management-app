# Enquiry Management System

A simple web application built using **Django (Backend)** and **ReactJS (Frontend)** to manage customer enquiries.

---

## 🚀 Features

- Submit enquiries with **Name, Email, Phone, and Message**
- View all enquiries in a table
- **Search** enquiries by name or email
- **Delete** enquiry (Admin only)
- Beautiful UI built with Material UI and Framer Motion animations

---

## 🛠️ Tech Stack

- **Frontend:** ReactJS, Material UI, Axios, Framer Motion
- **Backend:** Django, Django REST Framework
- **Database:** SQLite

---

## ⚙️ Setup Instructions

### 🔹 Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   
python -m venv env
env\Scripts\activate     # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver

###   Frontend (React) Setup:
cd my-react-app
npm install
npm run dev

###  API Endpoints
GET	/api/enquiries/	List all enquiries
POST	/api/enquiries/	Create a new enquiry
DELETE	/api/enquiries/<id>/	Delete enquiry by ID

