import { NextResponse, NextRequest } from "next/server";
import getCategories from "@/lib/utils/getCategories";

export async function GET(req) {
  try {
    const availableCategories = await getCategories();

    return NextResponse.json(availableCategories);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
