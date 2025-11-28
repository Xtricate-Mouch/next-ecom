export async function POST(req: Request) {
  const body = await req.json();
  console.log("📩 ข้อความจากฟอร์ม:", body);

  // (คุณสามารถเชื่อมฐานข้อมูลหรือส่งอีเมลที่นี่ได้ในอนาคต)
  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
