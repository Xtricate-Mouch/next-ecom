"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function HomePage() {
  const cards = ["Frontend", "Backend", "Full Stack"];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-100 to-white text-gray-800">
      {/* HERO */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-20"
      >
        <h1 className="text-5xl font-extrabold mb-4 text-blue-700">
          สวัสดีครับ ผมคือ Mouch 👋
        </h1>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          นักพัฒนาเว็บผู้ชื่นชอบการเรียนรู้เทคโนโลยีใหม่ ๆ
          และสร้างเว็บไซต์ที่ใช้งานง่ายด้วย Next.js + TailwindCSS
        </p>
        <Link
          href="/about"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all"
        >
          รู้จักผมเพิ่มเติม
        </Link>
      </motion.section>

      {/* CARDS */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full px-6 py-12"
      >
        {cards.map((title, index) => (
          <motion.div
            key={index}
            className="bg-white shadow-md rounded-lg p-6 text-center cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 * index }}
            whileHover={{
              scale: 1.05,
              rotate: 1,
              boxShadow: "0px 8px 20px rgba(0,0,0,0.15)",
            }}
          >
            <h3 className="text-2xl font-bold mb-3 text-blue-600">{title}</h3>
            <p className="text-gray-600 mb-4">
              {title === "Frontend"
                ? "พัฒนาเว็บที่ตอบสนองได้ดีด้วย React, Next.js และ TailwindCSS"
                : title === "Backend"
                ? "เขียน API และระบบจัดการข้อมูลด้วย Node.js และ Express"
                : "รวมทั้งสองด้านเข้าด้วยกัน สร้างเว็บที่สมบูรณ์พร้อมใช้งาน"}
            </p>

            {/* ปุ่ม */}
            <motion.button
              className="bg-blue-500 text-white px-4 py-2 rounded-md"
              whileHover={{
                scale: 1.1,
                backgroundColor: "#2563eb",
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              ดูรายละเอียด
            </motion.button>
          </motion.div>
        ))}
      </motion.section>
    </div>
  );
}
