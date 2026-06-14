import { NextRequest, NextResponse } from 'next/server';

const WEATHER_API_BASE = 'https://api.weatherapi.com/v1';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = searchParams.get('q');

  if (!query || query.trim().length < 2) {
    return NextResponse.json([], { status: 200 });
  }

  const apiKey = process.env.WEATHER_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'Server misconfiguration: API key missing' }, { status: 500 });
  }

  try {
    const upstream = await fetch(
      `${WEATHER_API_BASE}/search.json?key=${apiKey}&q=${encodeURIComponent(query)}`,
      { next: { revalidate: 60 } }
    );

    const data = await upstream.json();

    if (!upstream.ok) {
      return NextResponse.json(data, { status: upstream.status });
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'Failed to search cities' }, { status: 502 });
  }
}
