import dbConnect from "@/lib/dbConnect";
import Product from "@/models/Product";

export async function POST(request) {
  try {
    await dbConnect();

    const body = await request.json();
    const product = await Product.create(body);

    return Response.json(
      { success: true, msg: "✅✅ Data Added Successfully in DB. ✅✅" },
      { status: 201 }
    );
  } catch (error) {
    console.error("❌ Error creating product:", error);
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await dbConnect();
    const products = await Product.find({});
    return new Response(JSON.stringify(products), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}