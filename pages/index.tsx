import { useState } from "react";
import {
  Home,
  BarChart2,
  Users,
  Settings,
  LogOut,
  Bell,
  Mail,
  Calendar,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Mon", users: 400, revenue: 2400 },
  { name: "Tue", users: 300, revenue: 2210 },
  { name: "Wed", users: 500, revenue: 2290 },
  { name: "Thu", users: 278, revenue: 2000 },
  { name: "Fri", users: 489, revenue: 2181 },
  { name: "Sat", users: 239, revenue: 2500 },
  { name: "Sun", users: 349, revenue: 2100 },
];

export default function Dashboard() {
  const [active, setActive] = useState("Home");

  const menuItems = [
    { name: "Home", icon: <Home size={20} /> },
    { name: "Analytics", icon: <BarChart2 size={20} /> },
    { name: "Users", icon: <Users size={20} /> },
    { name: "Settings", icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-800">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-xl flex flex-col justify-between">
        <div>
          <div className="p-6 text-2xl font-bold text-blue-600">Admin Dashboard</div>
          <nav className="mt-4">
            {menuItems.map((item) => (
              <motion.button
                key={item.name}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActive(item.name)}
                className={`w-full flex items-center gap-3 px-6 py-3 text-left transition-colors rounded-xl mb-2 ${
                  active === item.name
                    ? "bg-blue-600 text-white"
                    : "hover:bg-gray-200"
                }`}
              >
                {item.icon}
                {item.name}
              </motion.button>
            ))}
          </nav>
        </div>
        <div className="p-6">
          <button className="flex items-center gap-2 text-red-500 hover:text-red-700">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-semibold">{active}</h1>
          <div className="flex gap-4">
            <button className="p-2 rounded-full bg-white shadow hover:bg-gray-100">
              <Bell size={20} />
            </button>
            <button className="p-2 rounded-full bg-white shadow hover:bg-gray-100">
              <Mail size={20} />
            </button>
            <button className="p-2 rounded-full bg-white shadow hover:bg-gray-100">
              <Calendar size={20} />
            </button>
          </div>
        </div>

        {active === "Home" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-6 bg-white shadow-md rounded-2xl"
            >
              <h2 className="text-lg font-medium">Total Users</h2>
              <p className="text-3xl font-bold mt-2">1,245</p>
              <p className="text-sm text-gray-500 mt-1">+12% from last week</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-6 bg-white shadow-md rounded-2xl"
            >
              <h2 className="text-lg font-medium">Active Sessions</h2>
              <p className="text-3xl font-bold mt-2">312</p>
              <p className="text-sm text-gray-500 mt-1">+8% from last week</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-6 bg-white shadow-md rounded-2xl"
            >
              <h2 className="text-lg font-medium">Revenue</h2>
              <p className="text-3xl font-bold mt-2">$12,430</p>
              <p className="text-sm text-gray-500 mt-1">+5% from last week</p>
            </motion.div>
          </div>
        )}

        {active === "Analytics" && (
          <div className="p-6 bg-white shadow-md rounded-2xl">
            <h2 className="text-xl font-semibold mb-4">Analytics Overview</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#2563eb"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#16a34a"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {active === "Users" && (
          <div className="p-6 bg-white shadow-md rounded-2xl">
            <h2 className="text-xl font-semibold mb-4">User Management</h2>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Role</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="p-3">Zandar</td>
                  <td className="p-3">zandar@gmail.com</td>
                  <td className="p-3">User</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">Ayyase</td>
                  <td className="p-3">AyyaseSetengahMateng@gmail.com</td>
                  <td className="p-3">Admin</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {active === "Settings" && (
          <div className="p-6 bg-white shadow-md rounded-2xl space-y-4">
            <h2 className="text-xl font-semibold mb-4">Settings</h2>
            <div>
              <label className="block mb-1 font-medium">Theme</label>
              <select className="w-full border rounded-lg p-2">
                <option>Light</option>
                <option>Dark</option>
              </select>
            </div>
            <div>
              <label className="block mb-1 font-medium">Language</label>
              <select className="w-full border rounded-lg p-2">
                <option>English</option>
                <option>Indonesian</option>
              </select>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
