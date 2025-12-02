'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Slot = { time: string; name: string };
type AppointmentDay = { date: string; slots: Slot[] };

// Mock appointments for the current month (replace with real data source later)
const mockAppointments: AppointmentDay[] = [
  { date: new Date().toISOString().slice(0, 10), slots: [
    { time: '09:00', name: 'John Doe' },
    { time: '11:30', name: 'Jane Smith' },
  ] },
  { date: (() => { const d = new Date(); d.setDate( d.getDate() + 3 ); return d.toISOString().slice(0,10); })(), slots: [
    { time: '14:00', name: 'Enkhbayar B.' }
  ] },
  { date: (() => { const d = new Date(); d.setDate( d.getDate() + 7 ); return d.toISOString().slice(0,10); })(), slots: [
    { time: '10:00', name: 'Bat-Erdene S.' },
    { time: '16:15', name: 'Altanzul T.' }
  ] },
];

function getMonthMatrix(year: number, month: number) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startWeekday = firstDay.getDay(); // 0=Sun

  const cells: (number | null)[] = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export default function AdminCalendarPage() {
  const today = new Date();
  const [currentYear] = useState(today.getFullYear());
  const [currentMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const monthCells = useMemo(() => getMonthMatrix(currentYear, currentMonth), [currentYear, currentMonth]);
  const monthLabel = useMemo(() => new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(new Date(currentYear, currentMonth, 1)), [currentYear, currentMonth]);

  const appointmentsByDate = useMemo(() => {
    const map = new Map<string, Slot[]>();
    mockAppointments.forEach(({ date, slots }) => map.set(date, slots));
    return map;
  }, []);

  const isToday = (d: number | null) => {
    if (!d) return false;
    return today.getDate() === d && today.getMonth() === currentMonth && today.getFullYear() === currentYear;
  };

  const dateString = (d: number) => {
    const mm = String(currentMonth + 1).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    return `${currentYear}-${mm}-${dd}`;
  };

  const dayHasAppointments = (d: number | null) => {
    if (!d) return false;
    return appointmentsByDate.has(dateString(d));
  };

  const selectedSlots = selectedDate ? appointmentsByDate.get(selectedDate) ?? [] : [];

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <section className="container mx-auto px-4 py-10">
        <div className="mb-8 text-center">
          <h1 className="section-title">Admin Calendar</h1>
          <p className="section-subtitle">Monthly overview of appointments</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">{monthLabel}</h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                <span className="h-3 w-3 rounded-full bg-green-500/80"></span>
                Has appointments
              </span>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center">
            {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((w) => (
              <div key={w} className="text-xs md:text-sm font-medium text-gray-500 dark:text-gray-400 py-2">{w}</div>
            ))}

            {monthCells.map((d, idx) => {
              const hasAppt = dayHasAppointments(d);
              const isT = isToday(d);
              const base = "relative aspect-square flex items-center justify-center rounded-lg border";
              const color = hasAppt
                ? "bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-700 text-green-700 dark:text-green-300"
                : "bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700";
              const ring = isT ? "ring-2 ring-purple-300" : "";

              return (
                <button
                  key={idx}
                  disabled={!d}
                  onClick={() => d && setSelectedDate(dateString(d))}
                  className={`${base} ${color} ${ring} transition-colors hover:border-purple-400 hover:bg-purple-50/60 dark:hover:bg-gray-700`}
                  aria-label={d ? `Day ${d}` : 'Empty'}
                >
                  {d && (
                    <span className="text-sm md:text-base font-medium">{d}</span>
                  )}
                  {hasAppt && (
                    <span className="absolute bottom-1 right-1 h-1.5 w-1.5 rounded-full bg-green-500" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence>
          {selectedDate && (
            <motion.div
              className="fixed inset-0 z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="absolute inset-0 bg-black/30" onClick={() => setSelectedDate(null)} />
              <motion.aside
                className="absolute right-0 top-0 h-full w-full sm:w-[380px] bg-white dark:bg-gray-800 shadow-2xl"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.25 }}
              >
                <div className="p-6 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
                  <div>
                    <h3 className="text-xl font-semibold">Appointments</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{selectedDate}</p>
                  </div>
                  <button className="btn-outline" onClick={() => setSelectedDate(null)}>Close</button>
                </div>

                <div className="p-6">
                  {selectedSlots.length === 0 ? (
                    <div className="text-center text-gray-600 dark:text-gray-300">
                      No appointments for this day
                    </div>
                  ) : (
                    <ul className="space-y-3">
                      {selectedSlots.map((slot, i) => (
                        <li key={i} className="flex items-center justify-between rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/40 px-4 py-3">
                          <span className="font-semibold text-gray-900 dark:text-white">{slot.time}</span>
                          <span className="text-gray-700 dark:text-gray-200">{slot.name}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.aside>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}

