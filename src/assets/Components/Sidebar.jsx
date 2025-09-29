import React, { useState, useEffect, useRef } from "react";
import {
  Home,
  History,
  Calendar,
  ClipboardList,
  BarChart2,
  MessageCircle,
  Phone,
  Settings,
  Menu,
  X,
} from "lucide-react";

const SidebarItem = ({ icon: Icon, label, active = false }) => (
  <li
    className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition ${
      active
        ? "bg-blue-100 text-blue-900 font-semibold"
        : "text-gray-500 hover:bg-gray-100"
    } cursor-pointer`}
  >
    <Icon className="w-5 h-5" />
    <span className="text-sm">{label}</span>
  </li>
);

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef(null);

  // Close sidebar on outside click (mobile only)
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="md:hidden p-4">
        <button
          className="text-gray-700 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <nav
        ref={sidebarRef}
        className={`fixed md:relative z-40 top-0 left-0 h-full w-64 bg-[#f9fbfd] p-6 shadow-lg transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex flex-col justify-between h-full">
          {/* Logo and Sections */}
          <div>
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-blue-900 mb-10">
              Health<span className="text-blue-900">care.</span>
            </h1>

            {/* General Section */}
            <section>
              <p className="text-xs text-gray-400 uppercase mb-5">General</p>
              <ul className="space-y-3">
                <SidebarItem icon={Home} label="Dashboard" active />
                <SidebarItem icon={History} label="History" />
                <SidebarItem icon={Calendar} label="Calendar" />
                <SidebarItem icon={ClipboardList} label="Appointments" />
                <SidebarItem icon={BarChart2} label="Statistics" />
              </ul>
            </section>

            {/* Tools Section */}
            <section className="mt-10">
              <p className="text-xs text-gray-400 uppercase mb-5">Tools</p>
              <ul className="space-y-3">
                <SidebarItem icon={MessageCircle} label="Chat" />
                <SidebarItem icon={Phone} label="Support" />
              </ul>
            </section>
          </div>

          {/* Settings Section */}
          <section className="mt-10">
            <ul className="space-y-3">
              <SidebarItem icon={Settings} label="Settings" />
            </ul>
          </section>
        </div>
      </nav>
    </>
  );
};

export default Sidebar;
