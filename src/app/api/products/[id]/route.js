import { NextResponse } from "next/server";
import getSingleProduct from "@/lib/utils/getSingleProduct";
import addReview from "@/lib/utils/addReview";

export async function GET(req, { params }) {
  const { id } = await params;
  const product = await getSingleProduct(id);
  return NextResponse.json(product[0]);
}

export async function PUT(req, { params }) {
  return NextResponse.json(
    { message: "Single Product Updated" },
    { status: 201 },
  );
}

export async function POST(req, { params }) {
  try {
    const { id } = await params;
    const reviewData = await req.json();
    const result = await addReview(Number(id), reviewData);

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}