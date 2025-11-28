import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-blue-700 text-white mt-10">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        {/* โลโก้ / ชื่อเว็บ */}
        <Link href="/" className="text-xl font-semibold tracking-wide hover:text-yellow-300">
          Mouch Site
        </Link>

        {/* เมนู footer */}
        <ul className="flex space-x-6 text-sm">
          <li><Link href="/">หน้าแรก</Link></li>
          <li><Link href="/about">เกี่ยวกับเรา</Link></li>
          <li><Link href="/contact">ติดต่อ</Link></li>
        </ul>

        {/* ลิขสิทธิ์ */}
        <p className="text-xs text-gray-300">
          © {new Date().getFullYear()} Mouch Yut. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
