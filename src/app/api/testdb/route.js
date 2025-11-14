import dbConnect from "@/lib/dbConnect";

export async function GET() {
  try {
    await dbConnect();
    return Response.json({ message: "✅ Database connected successfully" });
  } catch (error) {
    console.error("DB Connection Failed ❌", error);
    return Response.json({ error: "DB Connection Failed" }, { status: 500 }); 
  }
}
