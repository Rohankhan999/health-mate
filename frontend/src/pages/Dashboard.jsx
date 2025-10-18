import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HomeIcon, ArrowUpTrayIcon, PencilIcon, DocumentTextIcon, ClockIcon } from "@heroicons/react/24/solid";

const Dashboard = () => {
  const colors = {
    healthGreen: "#22c55e",
    healthBlue: "#38bdf8",
    softWhite: "#f8fafc",
  };

  const [activeSection, setActiveSection] = useState("overview");

  const menu = [
    { id: "overview", label: "Dashboard", icon: <HomeIcon className="w-5 h-5" /> },
    { id: "upload", label: "Upload Report", icon: <ArrowUpTrayIcon className="w-5 h-5" /> },
    { id: "vitals", label: "Add Manual Vitals", icon: <PencilIcon className="w-5 h-5" /> },
    { id: "view", label: "View Report", icon: <DocumentTextIcon className="w-5 h-5" /> },
    { id: "timeline", label: "Timeline", icon: <ClockIcon className="w-5 h-5" /> },
  ];

  // Motion variants
  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const listVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      {/* Sidebar */}
      <aside className="flex flex-col p-6 hidden md:flex" style={{ backgroundColor: colors.healthGreen, color: "white" }}>
        <h1 className="text-2xl font-bold mb-8">HealthMate</h1>
        <nav className="flex flex-col gap-3">
          {menu.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`flex items-center gap-2 rounded-md px-3 py-2 text-left w-full transition`}
              style={{
                backgroundColor: activeSection === item.id ? colors.healthBlue : "transparent",
                color: "white",
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              {item.icon} {item.label}
            </motion.button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <header className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-700">
            {menu.find((m) => m.id === activeSection)?.label}
          </h2>
          <div className="text-gray-600">Today: {new Date().toLocaleDateString()}</div>
        </header>

        <AnimatePresence exitBeforeEnter>
          {activeSection === "overview" && (
            <motion.section
              key="overview"
              className="rounded-xl p-6 shadow-md bg-white"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.4 }}
            >
              <motion.h3 variants={itemVariants} className="text-lg font-semibold mb-4">
                Reports & Stats Overview
              </motion.h3>
              <motion.p variants={itemVariants}>Summary of uploaded reports, vitals, and AI insights...</motion.p>
            </motion.section>
          )}

          {activeSection === "upload" && (
            <motion.section
              key="upload"
              className="rounded-xl p-6 shadow-md bg-white"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.4 }}
            >
              <motion.h3 variants={itemVariants} className="text-lg font-semibold mb-4">
                Upload Report
              </motion.h3>
              <motion.input variants={itemVariants} type="file" className="border p-2 rounded w-full" />
              <motion.button
                variants={itemVariants}
                className="mt-3 px-4 py-2 rounded text-white"
                style={{ backgroundColor: colors.healthGreen }}
              >
                Upload
              </motion.button>
            </motion.section>
          )}

          {activeSection === "vitals" && (
            <motion.section
              key="vitals"
              className="rounded-xl p-6 shadow-md bg-white"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.4 }}
            >
              <motion.h3 variants={itemVariants} className="text-lg font-semibold mb-4">
                Add Manual Vitals
              </motion.h3>
              <motion.form
                variants={listVariants}
                className="space-y-3"
                onSubmit={(e) => e.preventDefault()}
              >
                <motion.input variants={itemVariants} type="number" placeholder="Blood Pressure" className="border p-2 rounded w-full" />
                <motion.input variants={itemVariants} type="number" placeholder="Sugar Level" className="border p-2 rounded w-full" />
                <motion.input variants={itemVariants} type="number" placeholder="Weight" className="border p-2 rounded w-full" />
                <motion.textarea variants={itemVariants} placeholder="Notes" className="border p-2 rounded w-full"></motion.textarea>
                <motion.button
                  variants={itemVariants}
                  type="submit"
                  className="px-4 py-2 rounded text-white"
                  style={{ backgroundColor: colors.healthGreen }}
                >
                  Save
                </motion.button>
              </motion.form>
            </motion.section>
          )}

          {activeSection === "view" && (
            <motion.section
              key="view"
              className="rounded-xl p-6 shadow-md bg-white"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.4 }}
            >
              <motion.h3 variants={itemVariants} className="text-lg font-semibold mb-4">
                View Report
              </motion.h3>
              <motion.p variants={itemVariants}>Preview your reports and AI-generated summary here...</motion.p>
            </motion.section>
          )}

          {activeSection === "timeline" && (
            <motion.section
              key="timeline"
              className="rounded-xl p-6 shadow-md bg-white"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.4 }}
            >
              <motion.h3 variants={itemVariants} className="text-lg font-semibold mb-4">
                Timeline
              </motion.h3>
              <motion.ul variants={listVariants} className="space-y-2">
                {[
                  "10 Oct - Report uploaded",
                  "11 Oct - BP added",
                  "12 Oct - Sugar level updated",
                  "13 Oct - AI summary generated",
                ].map((activity, i) => (
                  <motion.li
                    key={i}
                    variants={itemVariants}
                    className="p-2 border-b border-gray-200"
                  >
                    {activity}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Dashboard;
