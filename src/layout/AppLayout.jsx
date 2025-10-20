// src/layouts/AppLayout.jsx
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function AppLayout({ user, onLogout }) {
  return (
    <div className=" h-screen flex bg-gray-900  text-gray-100 overflow-hidden">
      <Sidebar />
      <main className=" w-screen flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
