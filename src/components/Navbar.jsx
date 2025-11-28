"use client";
import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "หน้าแรก" },
    { href: "/about", label: "เกี่ยวกับเรา" },
    { href: "/contact", label: "ติดต่อ" },
    { href: "/dashboard", label: "แดชบอร์ด" }, // ✅ เพิ่มบรรทัดนี้
  ];

  return (
    <nav className="bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <Link href="/" className="text-2xl font-extrabold">
          Mouch Site
        </Link>

        {/* ลูป navItems */}
        <div className="space-x-6 text-lg">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`hover:text-yellow-300 transition-colors ${
                pathname === item.href ? "border-b-2 border-yellow-300 pb-1" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}

          {session ? (
            <>
              <span className="font-semibold">{session.user?.name}</span>
              <button
                onClick={() => signOut()}
                className="bg-red-500 px-4 py-2 rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => signIn("google")}
              className="bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
