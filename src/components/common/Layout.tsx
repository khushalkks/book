import React from "react";
import { NavLink } from "react-router-dom";

type LayoutProps = {
  children: React.ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="h-screen w-full flex bg-gray-100">

      <aside className="w-64 bg-white shadow-lg border-r p-5">
        <h1 className="text-xl font-semibold mb-6">
          AI Smart Notebook
        </h1>

        <nav className="space-y-2">

          <NavLink
            to="/"
            className={({ isActive }: { isActive: boolean }) =>
              `block p-2 rounded transition ${
                isActive ? "bg-indigo-600 text-white" : "hover:bg-gray-100"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/notebook"
            className={({ isActive }: { isActive: boolean }) =>
              `block p-2 rounded transition ${
                isActive ? "bg-indigo-600 text-white" : "hover:bg-gray-100"
              }`
            }
          >
            Notebook
          </NavLink>

          <NavLink
            to="/mindmap"
            className={({ isActive }: { isActive: boolean }) =>
              `block p-2 rounded transition ${
                isActive ? "bg-indigo-600 text-white" : "hover:bg-gray-100"
              }`
            }
          >
            Mind Map
          </NavLink>

          <NavLink
            to="/upload"
            className={({ isActive }: { isActive: boolean }) =>
              `block p-2 rounded transition ${
                isActive ? "bg-indigo-600 text-white" : "hover:bg-gray-100"
              }`
            }
          >
            Upload
          </NavLink>

          <NavLink
            to="/login"
            className={({ isActive }: { isActive: boolean }) =>
              `block p-2 rounded transition ${
                isActive ? "bg-indigo-600 text-white" : "hover:bg-gray-100"
              }`
            }
          >
            Login
          </NavLink>

        </nav>
      </aside>

      <main className="flex-1 p-6 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
