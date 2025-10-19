// app/api/weather/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const city = (body.city || "").toString().trim();
    if (!city) {
      return NextResponse.json({ error: "city is required" }, { status: 400 });
    }

    const apiKey = process.env.OPENWEATHERMAP_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "API key not configured on server" }, { status: 500 });
    }

    // ✅ Build URL correctly and encode the city
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city
    )}&units=metric&appid=${apiKey}`;

    const res = await fetch(url);
    const data = await res.json();

    if (!res.ok) {
      // forward upstream error (status + body)
      return NextResponse.json({ error: data }, { status: res.status });
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error("weather route error:", err);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
    
  }

  
}
