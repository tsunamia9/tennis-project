import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const name = request.nextUrl.searchParams.get("name");

  if (!name) {
    return NextResponse.json(
      { error: "Player name is required." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RAPIDAPI_KEY;
  const apiHost = process.env.RAPIDAPI_HOST;

  if (!apiKey || !apiHost) {
    return NextResponse.json(
      { error: "RapidAPI environment variables are missing." },
      { status: 500 },
    );
  }

  const playerSlug = name.trim().replace(/\s+/g, "");

  const url =
    `https://tennis-api-atp-wta-itf.p.rapidapi.com/tennis/v2/profile/${playerSlug}`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-rapidapi-host": apiHost,
        "x-rapidapi-key": apiKey,
      },
      cache: "no-store",
    });

    const text = await response.text();

    let data: unknown;

    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }

    if (!response.ok) {
      return NextResponse.json(
        {
          error: "Tennis API request failed.",
          status: response.status,
          details: data,
        },
        { status: response.status },
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Tennis API error:", error);

    return NextResponse.json(
      {
        error: "Could not connect to Tennis API.",
      },
      { status: 500 },
    );
  }
}