import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    key: process.env.OPENWEATHERMAP_API_KEY ? "loaded" : "not found",
  });
}
