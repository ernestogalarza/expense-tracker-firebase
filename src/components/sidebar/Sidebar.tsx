"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoBarChart, IoCash,IoMenu , IoClose} from 'react-icons/io5'
import { SiderbarMenuItems } from "./SiderbarMenuItems";
import { motion, AnimatePresence } from "framer-motion";
const menuItems = [
    {
        path: '/dashboard/home',
        icon:  <IoCash size={20} />,
        title: 'dashboard',
    },
    {
        path: '/dashboard/chart',
        icon:  <IoBarChart size={20} />,
        title: 'Chart',
    },
]


export const Sidebar = () => {

  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (

    <>
     {/* Botón hamburguesa (solo en mobile) */}
      <div className="md:hidden p-4 bg-white h-dvh">
        <button
          onClick={() => setOpen(true)}
          className="text-gray-700 focus:outline-none"
        >
          <IoMenu size={28} />
        </button>
      </div>

      {/* Sidebar - fijo en desktop */}
      <div className="hidden md:flex flex-col bg-white shadow-lg w-64 h-screen p-4">
        <h5 className="text-xl font-semibold mb-6">Expense Tracker</h5>
        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
                pathname === item.path
                  ? "bg-blue-100 text-blue-600 font-medium"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span>{item.icon}</span>
              {item.title}
            </Link>
          ))}
        </nav>
      </div>

      {/* Sidebar - Drawer en mobile con animación */}
      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 left-0 z-50 bg-white w-64 h-full shadow-lg p-4"
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 text-gray-700"
              >
                <IoClose size={24} />
              </button>

              <h5 className="text-xl font-semibold mb-6">Expense Tracker</h5>
              <nav className="flex flex-col gap-2">
                {menuItems.map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
                      pathname === item.path
                        ? "bg-blue-100 text-blue-600 font-medium"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <span>{item.icon}</span>
                    {item.title}
                  </Link>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>


   
  );
}