'use server';

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      phone,
      service,
      date, // e.g., "2025-11-05"
      time, // e.g., "14:30" aligned to 30-min
      message,
      language, // "mn" | "en"
    } = body;

    if (!name || !phone || !service || !date || !time) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const startsAt = new Date(`${date}T${time}:00`);

    // Validate 30-min slot alignment and business hours
    const mins = startsAt.getMinutes();
    if (!(mins === 0 || mins === 30)) {
      return NextResponse.json({ error: 'Invalid slot: must be 30-min interval' }, { status: 400 });
    }
    const weekday = new Date(`${date}T00:00:00`).getDay();
    const HOURS = {
      0: null,
      1: { open: '09:00', close: '18:00' },
      2: { open: '09:00', close: '18:00' },
      3: { open: '09:00', close: '18:00' },
      4: { open: '09:00', close: '18:00' },
      5: { open: '09:00', close: '18:00' },
      6: { open: '10:00', close: '16:00' },
    } as const;
    const hours = (HOURS as any)[weekday];
    if (!hours) {
      return NextResponse.json({ error: 'Clinic closed on selected day' }, { status: 400 });
    }
    const open = new Date(`${date}T${hours.open}:00`);
    const close = new Date(`${date}T${hours.close}:00`);
    if (startsAt < open || startsAt >= close) {
      return NextResponse.json({ error: 'Slot outside business hours' }, { status: 400 });
    }

    const dayStart = new Date(`${date}T00:00:00`);
    const dayEnd = new Date(`${date}T23:59:59`);
    const phoneExisting = await prisma.appointment.findFirst({
      where: {
        phone,
        startsAt: {
          gte: dayStart,
          lte: dayEnd,
        },
      },
      select: { id: true },
    });
    if (phoneExisting) {
      return NextResponse.json({ error: 'Phone already booked for this day' }, { status: 409 });
    }

    // Prevent double-booking
    const existing = await prisma.appointment.findFirst({
      where: { startsAt },
      select: { id: true },
    });
    if (existing) {
      return NextResponse.json({ error: 'Slot already booked' }, { status: 409 });
    }

    const appt = await prisma.appointment.create({
      data: {
        name,
        email,
        phone,
        service,
        startsAt,
        message,
        language,
      },
      select: { id: true },
    });

    return NextResponse.json({ id: appt.id }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const pageParam = searchParams.get('page');
    const limitParam = searchParams.get('limit');
    const page = Math.max(1, Number(pageParam || 1));
    const limit = Math.min(100, Math.max(1, Number(limitParam || 10)));
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      prisma.appointment.findMany({
        orderBy: { startsAt: 'desc' },
        skip,
        take: limit,
        select: {
          id: true,
          name: true,
          phone: true,
          email: true,
          service: true,
          startsAt: true,
          status: true,
          createdAt: true,
        },
      }),
      prisma.appointment.count(),
    ]);

    return NextResponse.json(
      {
        items,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
      { status: 200 }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
