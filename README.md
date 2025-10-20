# React Role-Based Dashboard

A **modern role-based dashboard** built with **React**, **Tailwind CSS**, and **Framer Motion**, featuring:  
 Authentication, Role-Based Access Control (RBAC), Animated Sidebar, and Secure Logout.

---

## Features

✅ **Login System** with dummy users  
✅ **Admin vs. Sales Roles** (RBAC)  
✅ **Protected Routes** using React Router  
✅ **Animated Collapsible Sidebar** (Framer Motion)  
✅ **Persistent Auth** via LocalStorage  
✅ **Logout & Redirect** to `/login`  
✅ **Clean UI** with Tailwind Glassmorphism

## ⚙️ Tech Stack

| Category         | Technology              |
| ---------------- | ----------------------- |
| Frontend         | **React 18**, **Vite**  |
| Styling          | **Tailwind CSS**        |
| Animations       | **Framer Motion**       |
| Routing          | **React Router DOM v6** |
| Icons            | **Lucide React**        |
| State Management | **Context API**         |
| Auth Persistence | **LocalStorage**        |

---

## 🔑 Dummy Login Credentials

| Role         | Email               | Password   |
| ------------ | ------------------- | ---------- |
| 👑 **Admin** | `admin@example.com` | `admin123` |
| 💼 **Sales** | `sales@example.com` | `sales123` |

---

## 🧩 Role Access Matrix

| Page / Feature | Admin | Sales |
| -------------- | :---: | :---: |
| Overview       |  ✅   |  ✅   |
| Sales          |  ✅   |  ✅   |
| Analytics      |  ✅   |  ✅   |
| Orders         |  ✅   |  ✅   |
| Products       |  ✅   |  ❌   |
| Users          |  ✅   |  ❌   |
| Settings       |  ✅   |  ❌   |

## 🧠 How It Works

🔐 Authentication

- Dummy credentials from src/auth/users.js
- Successful login stores session in localStorage
- AuthContext manages state & exposes login() and logout()

### 🔐 Authentication

- Dummy credentials stored in `src/auth/users.js`
- Successful login saves user info in `localStorage`
- `AuthContext` manages session and provides `login()` / `logout()`

🧾 Future Improvements

- Connect backend with Express + JWT
- Add registration & forgot password
- Dark/Light mode toggle
