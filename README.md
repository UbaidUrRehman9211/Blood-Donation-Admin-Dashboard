# 🩸 Qalb Foundation — Blood Donation Admin Dashboard

A modern and responsive **Blood Donation Management Admin Dashboard** built for **Qalb Foundation**.

The dashboard provides administrators with a centralized interface to manage blood donation activities, monitor donor information, handle blood requests, and manage foundation operations.

## ✨ Features

* 🔐 Admin Login & Authentication Interface
* 📊 Admin Dashboard
* 🩸 Blood Donation Management
* 👥 Donor Management
* 🏥 Blood Request Management
* 📋 Donation Records
* 📈 Dashboard Statistics
* 🔎 Data Management Interface
* 🎨 Modern Dark UI
* 📱 Responsive Design
* ⚡ Smooth UI Animations
* 🧭 Protected Admin Routes
* 💾 Authentication state management

## 🛠️ Technologies Used

* **React.js**
* **JavaScript**
* **Tailwind CSS**
* **Framer Motion**
* **React Router DOM**
* **React Icons**
* **Vite**
* **LocalStorage**

## 📁 Project Structure

```text
project/
├── public/
│
├── src/
│   ├── components/
│   │   ├── ...
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   └── ...
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── ...
│
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

> The exact folder structure can vary depending on the current project implementation.

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

```bash
cd YOUR_PROJECT_FOLDER
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🔐 Admin Dashboard

The project contains an administrator login interface for accessing the dashboard.

The current development version uses frontend-based authentication.

> **Security Note:** Hardcoded credentials should not be used in a production application. For production, authentication should be implemented using a secure authentication system such as Supabase Auth.

## 🩸 Blood Donation Management

The dashboard is designed to support common blood donation operations such as:

* Managing blood donors
* Viewing donor information
* Tracking blood groups
* Managing blood requests
* Monitoring donation activities
* Managing blood availability
* Viewing important dashboard statistics

## 📊 Dashboard

The admin dashboard provides an overview of foundation activities through:

* Total Donors
* Blood Requests
* Donations
* Available Blood
* Recent Activities
* Blood Group Information

## 🎨 Design

The interface follows a modern dashboard design with:

* Dark theme
* Glassmorphism UI
* Red/rose blood donation accent colors
* Responsive layouts
* Modern cards
* Animated transitions
* Clean navigation
* Accessible form controls

## 🔮 Future Improvements

* [ ] Supabase database integration
* [ ] Supabase Authentication
* [ ] Secure admin roles
* [ ] Donor CRUD operations
* [ ] Blood request CRUD operations
* [ ] Blood inventory management
* [ ] Blood group filtering
* [ ] Search and pagination
* [ ] Admin profile management
* [ ] Dashboard analytics
* [ ] Real-time notifications
* [ ] Email notifications
* [ ] Production deployment

## 📦 Production Build

To create a production build:

```bash
npm run build
```

## 👨‍💻 Author

**Ubaid Ur Rehman**

BS Software Engineering

## 📄 License

This project is developed for educational and foundation management purposes.
