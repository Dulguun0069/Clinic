'use server';

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Business hours by weekday (0=Sun..6=Sat)
const HOURS: Record<number, { open: string; close: string } | null> = {
  0: null, // Sunday closed
  1: { open: '09:00', close: '18:00' },
  2: { open: '09:00', close: '18:00' },
  3: { open: '09:00', close: '18:00' },
  4: { open: '09:00', close: '18:00' },
  5: { open: '09:00', close: '18:00' },
  6: { open: '10:00', close: '16:00' }, // Saturday
};

function toDateAt(dateStr: string, timeStr: string): Date {
  // dateStr: YYYY-MM-DD, timeStr: HH:MM
  return new Date(`${dateStr}T${timeStr}:00`);
}

function formatHM(d: Date): string {
  const h = d.getHours().toString().padStart(2, '0');
  const m = d.getMinutes().toString().padStart(2, '0');
  return `${h}:${m}`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const dateStr = searchParams.get('date'); // YYYY-MM-DD
  if (!dateStr) {
    return NextResponse.json({ error: 'Missing date' }, { status: 400 });
  }

  const day = new Date(`${dateStr}T00:00:00`);
  const weekday = day.getDay();
  const hours = HOURS[weekday];
  if (!hours) {
    return NextResponse.json({ availableTimes: [] }, { status: 200 });
  }

  const open = toDateAt(dateStr, hours.open);
  const close = toDateAt(dateStr, hours.close);

  // Generate 30-min slots
  const slots: Date[] = [];
  for (let cur = new Date(open); cur < close; cur = new Date(cur.getTime() + 30 * 60 * 1000)) {
    slots.push(new Date(cur));
  }

  // Fetch existing appointments for the day
  const dayStart = toDateAt(dateStr, '00:00');
  const dayEnd = toDateAt(dateStr, '23:59');
  const existing = await prisma.appointment.findMany({
    where: {
      startsAt: {
        gte: dayStart,
        lte: dayEnd,
      },
    },
    select: { startsAt: true },
  });

  const taken = new Set(existing.map((e) => new Date(e.startsAt).getTime()));
  const availableTimes = slots
    .filter((s) => !taken.has(s.getTime()))
    .map((s) => formatHM(s));

  return NextResponse.json({ availableTimes }, { status: 200 });
}