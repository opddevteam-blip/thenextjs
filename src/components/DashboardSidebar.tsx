'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardSidebar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-20 p-2 rounded-md bg-indigo-600 text-white"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isMobileMenuOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* Sidebar */}
      <div
        className={`${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 fixed inset-y-0 left-0 w-64 bg-indigo-700 transform transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 z-10`}
      >
        <div className="flex items-center justify-center h-16 bg-indigo-800">
          <span className="text-white font-semibold text-lg">Admin Dashboard</span>
        </div>
        <nav className="mt-5">
          <a
            href="/dashboard"
            className="flex items-center px-6 py-2 text-gray-100 hover:bg-indigo-600"
          >
            <span className="mx-3">Dashboard</span>
          </a>
          <a
            href="/dashboard/users"
            className="flex items-center px-6 py-2 text-gray-100 hover:bg-indigo-600"
          >
            <span className="mx-3">Users</span>
          </a>
          <a
            href="/dashboard/settings"
            className="flex items-center px-6 py-2 text-gray-100 hover:bg-indigo-600"
          >
            <span className="mx-3">Settings</span>
          </a>
        </nav>
      </div>
    </>
  );
}
