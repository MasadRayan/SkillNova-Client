# 🌟 SkillNova  
🔗 CLIENT SIDE LIVE LOCATION: https://skill-nova-app.web.app/

> **SkillNova** is a modern EdTech platform that empowers students and teachers with a seamless experience for managing classes, assignments, and learning progress. Featuring secure authentication, dynamic dashboards, real-time payments, and a sleek responsive design.

---

## 🔐 Authentication Features
- 🔑 New users can register with name, email, password, and photo.
- 🔓 Social Login via Google supported.
- 🔒 Role-based protected routes for students, teachers, and admins.
- ✅ Firebase JWT authentication with backend route protection.
- 🔁 Auto logout & session tracking.
- 🔔 Success and error feedback with React Toastify.

---

## 🏠 Home Page Features
- 🧭 Navigation: Dynamic navbar with routes based on login status and role.
- 🖼️ Hero section with engaging intro and call to action.
- 📚 Featured Classes carousel showing trending content.
- 👨‍🏫 “Why SkillNova” section explaining platform benefits.
- 👨‍🎓 Testimonials section with real student reviews.
- 📈 Stats section with animated counters (CountUp) on scroll.
- 🎨 Modern footer with navigation and social icons.

---

## 📱 Responsive Layout
- ✅ Fully responsive: Mobile, Tablet, Desktop optimized.
- 💨 Tailwind CSS and Daisy UI based clean design.
- 🌗 Dark mode supported for better accessibility.

---

## 🔄 Routing Structure

| Route                        | Description                             |
|-----------------------------|-----------------------------------------|
| `/`                         | Home Page                               |
| `/login` & `/register`      | Auth pages                              |
| `/dashboard/student`        | Student Dashboard                       |
| `/dashboard/teacher`        | Teacher Dashboard                       |
| `/dashboard/admin`          | Admin Dashboard                         |
| `/classes`                  | Explore all classes                     |
| `/payment-history`          | Student payment history + invoices      |
| `/404`                      | Custom Not Found page                   |

---

## 👩‍🏫 Role-Based Dashboard Features

### 🧑‍🎓 Student Dashboard
- 📦 View enrolled classes.
- 📝 Submit assignments.
- 💳 View payment history (with downloadable PDF invoices).
- 📜 Invoice PDF includes logo, watermark, paid date, and styled table.

### 👨‍🏫 Teacher Dashboard
- ➕ Add and manage classes.
- ✅ View assignments submitted.
- 💸 See total earnings, enrolled students.

### 🛡️ Admin Dashboard
- 🔍 Overview of total users, classes, earnings, submissions.
- 📊 Pie chart of platform stats.
- 🧑 Manage users and teacher approvals.

---

## 📄 PDF Invoice Features (Payment History)
- 📎 Custom-styled downloadable invoice.
- 🖼️ Logo at the top.
- 🧾 Table layout for multiple items.
- 🕓 Paid date in *italics*.
- 💧 Semi-transparent “PAID” watermark across the page.

---

## 🌈 UI/UX & Animations
- 🎞️ Framer Motion, React Awesome Reveal for transitions.
- 📢 Toasts and Alerts: React Toastify + SweetAlert2.
- 🧩 Icons from React Icons.
- 🌀 CountUp + AOS for counters and scroll effects.

---

## 🔧 Tools & Packages Used

| Feature               | Package/Tool                              |
|-----------------------|-------------------------------------------|
| Frontend              | React (v19.1.0)                           |
| Styling               | Tailwind CSS, Daisy UI (v4.1.8)           |
| Routing               | React Router DOM (v7.6.2)                 |
| Backend Auth          | Firebase Admin SDK + JWT                  |
| Backend Framework     | Node.js + Express                         |
| Database              | MongoDB Atlas (via Mongoose)              |
| Animation             | Framer Motion, AOS, CountUp               |
| Icons                 | React Icons (v5.5.0)                      |
| PDF                   | @react-pdf/renderer (v3.1.14)             |
| Notifications         | React Toastify, SweetAlert2               |
| Date Tools            | Date-fns (v4.1.0)                         |
| API Communication     | Axios (v1.9.0)                            |

---

## 🖥️ Backend & Server Info
- 🔐 Firebase Admin SDK for ID token verification.
- 🧮 Aggregated APIs for dashboard data (stats, payments, earnings).
- 🔃 Protected APIs with JWT.
- ⚙️ `.env` used for securing credentials and keys.

---

## 🧪 Bonus Features
- 🎨 Dynamic teacher rejection re-request logic.
- 📜 Styled Invoices with watermark and branding.
- 📊 Pie chart on admin dashboard.
- 🔄 Dashboard counters update dynamically from MongoDB.
- 🔁 Student view persists previous payment history.


