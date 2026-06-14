import { NextRequest, NextResponse } from 'next/server';

const WEATHER_API_BASE = 'https://api.weatherapi.com/v1';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const city = searchParams.get('q');
  const dt = searchParams.get('dt'); // YYYY-MM-DD

  if (!city || !dt) {
    return NextResponse.json({ error: 'Both q and dt are required' }, { status: 400 });
  }

  const apiKey = process.env.WEATHER_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'Server misconfiguration: API key missing' }, { status: 500 });
  }

  try {
    const upstream = await fetch(
      `${WEATHER_API_BASE}/history.json?key=${apiKey}&q=${encodeURIComponent(city)}&dt=${dt}&aqi=yes`,
      { next: { revalidate: 3600 } } // historical data never changes, cache 1h
    );

    const data = await upstream.json();

    if (!upstream.ok) {
      return NextResponse.json(data, { status: upstream.status });
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch history data' }, { status: 502 });
  }
}
