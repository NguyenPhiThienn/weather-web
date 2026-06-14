import { NextRequest, NextResponse } from 'next/server';

const WEATHER_API_BASE = 'https://api.weatherapi.com/v1';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const city = searchParams.get('q');
  const days = searchParams.get('days') ?? '7';

  if (!city) {
    return NextResponse.json({ error: 'City (q) is required' }, { status: 400 });
  }

  const apiKey = process.env.WEATHER_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'Server misconfiguration: API key missing' }, { status: 500 });
  }

  try {
    const upstream = await fetch(
      `${WEATHER_API_BASE}/forecast.json?key=${apiKey}&q=${encodeURIComponent(city)}&days=${days}&aqi=yes&alerts=no`,
      { next: { revalidate: 300 } } // cache 5 min on server
    );

    const data = await upstream.json();

    if (!upstream.ok) {
      return NextResponse.json(data, { status: upstream.status });
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch weather data' }, { status: 502 });
  }
}
