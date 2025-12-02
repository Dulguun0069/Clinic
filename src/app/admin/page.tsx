"use client";

import { useEffect, useMemo, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

type AppointmentItem = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  service: string;
  startsAt: string;
  status: string;
  createdAt: string;
};

type ApiResponse = {
  items: AppointmentItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

function formatDateTime(iso: string) {
  const d = new Date(iso);
  const date = d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const time = d.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
  return { date, time };
}

function getMonthMatrix(year: number, month: number) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startWeekday = firstDay.getDay();
  const cells: (number | null)[] = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const today = new Date();
  const [currentYear] = useState(today.getFullYear());
  const [currentMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);

  useEffect(() => {
    const flag = typeof window !== "undefined" && localStorage.getItem("admin_auth") === "true";
    if (flag) setAuthed(true);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    if (username === "admin" && password === "admin123") {
      localStorage.setItem("admin_auth", "true");
      setAuthed(true);
    } else {
      setLoginError("Invalid credentials");
    }
  };

  const logout = () => {
    localStorage.removeItem("admin_auth");
    setAuthed(false);
    setUsername("");
    setPassword("");
  };

  const loadAllAppointments = async () => {
    setLoading(true);
    setError(null);
    try {
      const first = await fetch(`/api/appointments?page=1&limit=100`);
      if (!first.ok) throw new Error("Failed to load appointments");
      const json: ApiResponse = await first.json();
      let items = json.items;
      for (let p = 2; p <= json.totalPages; p++) {
        const r = await fetch(`/api/appointments?page=${p}&limit=100`);
        if (!r.ok) throw new Error("Failed to load appointments");
        const j: ApiResponse = await r.json();
        items = items.concat(j.items);
      }
      setAppointments(items);
    } catch (e: any) {
      setError(e.message || "Error loading appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authed) {
      loadAllAppointments();
    }
  }, [authed]);

  const monthCells = useMemo(() => getMonthMatrix(currentYear, currentMonth), [currentYear, currentMonth]);
  const monthLabel = useMemo(() => new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(new Date(currentYear, currentMonth, 1)), [currentYear, currentMonth]);

  const dateString = (d: number) => {
    const mm = String(currentMonth + 1).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    return `${currentYear}-${mm}-${dd}`;
  };

  const byDay = useMemo(() => {
    const map = new Map<string, AppointmentItem[]>();
    appointments.forEach((a) => {
      const d = new Date(a.startsAt);
      if (d.getMonth() !== currentMonth || d.getFullYear() !== currentYear) return;
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const arr = map.get(key) || [];
      arr.push(a);
      map.set(key, arr);
    });
    return map;
  }, [appointments, currentMonth, currentYear]);

  const isToday = (d: number | null) => {
    if (!d) return false;
    return today.getDate() === d && today.getMonth() === currentMonth && today.getFullYear() === currentYear;
  };

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <Navbar />
      <section className="py-10">
        <div className="container mx-auto px-4 max-w-xl">
          {!authed ? (
            <div className="mx-auto max-w-md bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 p-6">
              <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
              {loginError && (
                <div className="mb-3 text-red-600">{loginError}</div>
              )}
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Username</label>
                  <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:border-gray-600"
                    autoFocus
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>
                <button type="submit" className="btn-primary w-full">Login</button>
              </form>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold">Admin – Calendar</h1>
                <button onClick={logout} className="px-3 py-1 rounded border border-gray-300 dark:border-gray-600">Logout</button>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{monthLabel}</h2>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                    <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-green-500/80" /> Has appointments</span>
                    {loading && <span>Loading…</span>}
                    {error && <span className="text-red-600">{error}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center">
                  {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((w) => (
                    <div key={w} className="text-xs md:text-sm font-medium text-gray-500 dark:text-gray-400 py-1.5">{w}</div>
                  ))}

                  {monthCells.map((d, idx) => {
                    const key = d ? dateString(d) : '';
                    const hasAppt = d ? byDay.has(key) : false;
                    const isT = isToday(d);
                    const base = "relative h-8 md:h-10 flex items-center justify-center rounded-md border";
                    const color = hasAppt
                      ? "bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-700 text-green-700 dark:text-green-300"
                      : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700";
                    const ring = isT ? "ring ring-purple-300/60" : "";

                    return (
                      <button
                        key={idx}
                        disabled={!d}
                        onClick={() => d && setSelectedDate(key)}
                        className={`${base} ${color} ${ring} transition-colors hover:border-purple-400 hover:bg-purple-50/60 dark:hover:bg-gray-700`}
                        aria-label={d ? `Day ${d}` : 'Empty'}
                      >
                        {d && (
                          <span className="text-[11px] md:text-xs font-medium">{d}</span>
                        )}
                        {hasAppt && (
                          <span className="absolute bottom-1 right-1 h-1.5 w-1.5 rounded-full bg-green-500" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedDate && (
                <div className="fixed inset-0 z-50">
                  <div className="absolute inset-0 bg-black/30" onClick={() => setSelectedDate(null)} />
                  <aside className="absolute right-0 top-0 h-full w-full sm:w-[380px] bg-white dark:bg-gray-800 shadow-2xl">
                    <div className="p-6 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
                      <div>
                        <h3 className="text-xl font-semibold">Appointments</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{selectedDate}</p>
                      </div>
                      <button className="btn-outline" onClick={() => setSelectedDate(null)}>Close</button>
                    </div>
                    <div className="p-6">
                      {byDay.get(selectedDate)?.length ? (
                        <ul className="space-y-3">
                          {byDay.get(selectedDate)!.sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime()).map((slot) => (
                            <li key={slot.id} className="flex items-center justify-between rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/40 px-4 py-3">
                              <span className="font-semibold text-gray-900 dark:text-white">{new Date(slot.startsAt).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</span>
                              <div className="flex items-center gap-3">
                                <span className="text-gray-700 dark:text-gray-200">{slot.name}</span>
                                <span className="text-xs px-2 py-1 rounded border border-purple-200 dark:border-purple-700 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 capitalize">{slot.service}</span>
                              </div>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="text-center text-gray-600 dark:text-gray-300">No appointments for this day</div>
                      )}
                    </div>
                  </aside>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
