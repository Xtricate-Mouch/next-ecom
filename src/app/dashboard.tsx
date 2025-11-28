import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import { authOptions } from "../app/api/auth/[...nextauth]/route.js";

export default async function DashboardPage() {
  // ✅ ดึง session จากฝั่ง server
  const session = await getServerSession(authOptions);

  // ❌ ถ้าไม่มี session ให้ redirect กลับหน้าแรก
  if (!session) {
    redirect("/");
  }

  // ✅ ถ้ามี session แสดงหน้า Dashboard
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">
      <h1 className="text-4xl font-bold mb-6">📊 Dashboard</h1>

      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8 text-center max-w-md w-full">
        <Image
          src={session.user?.image || "/default-avatar.png"}
          alt="User Avatar"
          width={80}
          height={80}
          className="rounded-full mx-auto mb-4"
        />
        <h2 className="text-2xl font-semibold">{session.user?.name}</h2>
        <p className="text-gray-600 dark:text-gray-300">{session.user?.email}</p>

        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          ยินดีต้อนรับกลับครับ! 🎉
        </p>
      </div>
    </div>
  );
}
