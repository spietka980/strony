import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const categories = await db.menuCategory.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      items: { where: { available: true }, orderBy: { name: "asc" } },
    },
  });
  return NextResponse.json(categories);
}
