import { NextResponse } from "next/server";
import { getAllProductData } from "@/lib/utils/getProductData";
import createProduct from "@/lib/utils/createProduct";
import editProduct from "@/lib/utils/editProduct";
import deleteProduct from "@/lib/utils/deleteProduct";
import validator from "@/lib/utils/validator";

export async function GET(req) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const param = searchParams.get("category");

    const products = await getAllProductData(param);
    if (products.length === 0) throw new Error(`Nothing ${!param || param === "undefined" ? "to see:(" : `for ${param}`}`);

      return NextResponse.json(products, {
        headers: { "Content-Type": "application/json" },
        status: 200,
      });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const newProductData = await req.json();
    validator(newProductData);
    const result = await createProduct(newProductData);

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}

export async function DELETE(req) {
  const searchParams = req.nextUrl.searchParams;
  const id = Number(searchParams.get("id"));
  try {
    const result = await deleteProduct(id);

    return NextResponse.json(result, { status: 410 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const { id, title, description, category, genres, year, imdbRating, rottenTomatoes, image } = await req.json();

    const result = await editProduct(id, {
      title,
      description,
      category,
      genres,
      year,
      imdbRating,
      rottenTomatoes,
      image,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
