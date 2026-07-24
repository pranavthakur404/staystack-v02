"use client";

import React from "react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import {
  TrendingUp, TrendingDown, Calendar, Building2, Home, BedDouble,
  Package, Users, Ticket, UserCircle, LogIn, LogOut, Clock,
  AlertCircle, CheckCircle2, AlertTriangle, ArrowUpRight,
} from "lucide-react";
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription,
} from "@/components/ui/Card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import Container from "@/components/ui/Container";

/* ── Data ─────────────────────────────────────────────────── */

const sparklineData = [18, 28, 22, 35, 30, 42, 38, 45];

const bookingChartData = [
  { name: "Jan", thisYear: 40, lastYear: 33 },
  { name: "Feb", thisYear: 30, lastYear: 27 },
  { name: "Mar", thisYear: 55, lastYear: 44 },
  { name: "Apr", thisYear: 47, lastYear: 39 },
  { name: "May", thisYear: 62, lastYear: 51 },
  { name: "Jun", thisYear: 38, lastYear: 35 },
  { name: "Jul", thisYear: 70, lastYear: 58 },
];

const paymentMethods = [
  { name: "UPI",    value: 38, color: "#007BFF" },
  { name: "Card",   value: 29, color: "#123E86" },
  { name: "Cash",   value: 22, color: "#4DA6FF" },
  { name: "Online", value: 11, color: "#CCE5FF" },
];

const todayTransactions = [
  { time: "6 AM",  amount: 12 },
  { time: "9 AM",  amount: 45 },
  { time: "12 PM", amount: 38 },
  { time: "3 PM",  amount: 62 },
  { time: "6 PM",  amount: 55 },
  { time: "9 PM",  amount: 28 },
];

const portfolio = [
  { label: "Total Brand",       value: 12,   icon: Building2  },
  { label: "Total Property",    value: 48,   icon: Home       },
  { label: "Total Room",        value: 1240, icon: BedDouble  },
  { label: "Total Inventory",   value: 3680, icon: Package    },
  { label: "Total Users",       value: 286,  icon: Users      },
  { label: "Bookings",          value: 5421, icon: Calendar   },
  { label: "Upcoming Bookings", value: 134,  icon: Clock      },
  { label: "Total Guests",      value: 9870, icon: UserCircle },
];

const todayBookings = [
  { id: "BK-001", guest: "Alice Johnson",  room: "Deluxe Suite",    property: "Horizon Mumbai", checkIn: "Today",    nights: 3, status: "Confirmed"  },
  { id: "BK-002", guest: "Bob Smith",      room: "Standard Room",   property: "Horizon Delhi",  checkIn: "Today",    nights: 1, status: "Pending"    },
  { id: "BK-003", guest: "Charlie Brown",  room: "Ocean View",      property: "Horizon Goa",    checkIn: "Today",    nights: 5, status: "Checked In" },
  { id: "BK-004", guest: "Diana Prince",   room: "Penthouse",       property: "Horizon Mumbai", checkIn: "Today",    nights: 2, status: "Confirmed"  },
  { id: "BK-005", guest: "Evan Wright",    room: "Standard Room",   property: "Horizon Delhi",  checkIn: "Today",    nights: 1, status: "Cancelled"  },
  { id: "BK-006", guest: "Fiona Green",    room: "Executive Suite", property: "Horizon Pune",   checkIn: "Today",    nights: 4, status: "Confirmed"  },
];

const activeTickets = [
  { id: "TK-001", title: "AC not working — Room 204", property: "Horizon Mumbai", priority: "High",   time: "2h ago" },
  { id: "TK-002", title: "Extra towels requested",     property: "Horizon Goa",   priority: "Low",    time: "3h ago" },
  { id: "TK-003", title: "Billing query from guest",   property: "Horizon Delhi", priority: "Medium", time: "5h ago" },
  { id: "TK-004", title: "Pool area maintenance",      property: "Horizon Goa",   priority: "Medium", time: "6h ago" },
];

/* ── Helpers ──────────────────────────────────────────────── */

const statusConfig = {
  Confirmed:    { bg: "bg-blue-100",    text: "text-blue-700",    dot: "bg-blue-500"    },
  "Checked In": { bg: "bg-emerald-100", text: "text-emerald-700", dot: "bg-emerald-500" },
  Pending:      { bg: "bg-amber-100",   text: "text-amber-700",   dot: "bg-amber-400"   },
  Cancelled:    { bg: "bg-red-100",     text: "text-red-600",     dot: "bg-red-400"     },
};

const priorityConfig = {
  High:   { bg: "bg-red-50",    text: "text-red-600",    Icon: AlertCircle   },
  Medium: { bg: "bg-amber-50",  text: "text-amber-600",  Icon: AlertTriangle },
  Low:    { bg: "bg-slate-100", text: "text-slate-500",  Icon: CheckCircle2  },
};

function fmt(n) {
  return n >= 1000 ? n.toLocaleString("en-IN") : String(n);
}

function initials(name) {
  return name.split(" ").map((p) => p[0]).join("").slice(0, 2);
}

/* ── Mini sparkline ───────────────────────────────────────── */
function Sparkline({ data, color = "rgba(255,255,255,0.7)", fill = "rgba(255,255,255,0.12)" }) {
  const W = 100, H = 32;
  const max = Math.max(...data), min = Math.min(...data), range = max - min || 1;
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * W,
    y: H - ((v - min) / range) * (H - 4) - 2,
  }));
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const area = `${line} L ${W},${H} L 0,${H} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-8" preserveAspectRatio="none">
      <path d={area} fill={fill} />
      <path d={line} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/* ── Chart tooltip ────────────────────────────────────────── */
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const thisYear = payload.find((p) => p.dataKey === "thisYear");
  const lastYear = payload.find((p) => p.dataKey === "lastYear");
  const diff = thisYear && lastYear ? thisYear.value - lastYear.value : null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg px-4 py-3 min-w-40">
      <p className="text-[12px] font-semibold text-slate-400 mb-2">{label}</p>
      {thisYear && (
        <div className="flex items-center justify-between gap-4">
          <span className="text-[12px] text-slate-500">This year</span>
          <span className="text-[14px] font-black text-blue-600">{thisYear.value}</span>
        </div>
      )}
      {lastYear && (
        <div className="flex items-center justify-between gap-4 mt-1">
          <span className="text-[12px] text-slate-500">Last year</span>
          <span className="text-[14px] font-black text-slate-400">{lastYear.value}</span>
        </div>
      )}
      {diff !== null && (
        <div className={`mt-2 pt-2 border-t border-slate-100 text-[11px] font-bold ${diff >= 0 ? "text-emerald-500" : "text-red-400"}`}>
          {diff >= 0 ? "▲" : "▼"} {Math.abs(diff)} bookings {diff >= 0 ? "more" : "less"}
        </div>
      )}
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────── */

export default function DashboardPage() {
  return (
    <main className="min-h-screen pt-17" style={{ background: "#F7F8FA" }}>
      <Container size="xl" className="pt-5 pb-8 space-y-6">

        {/* ── Header ───────────────────────────────────────── */}
        <div>
          <p className="text-[12px] font-semibold text-slate-400 uppercase tracking-widest mb-1">Overview</p>
          <h1 className="text-[26px] font-black text-slate-900 leading-none">Dashboard</h1>
        </div>

        {/* ── KPI row ──────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {/* Today's Revenue */}
          <div
            className="rounded-2xl p-6 flex flex-col justify-between gap-6 sm:col-span-2 lg:col-span-1"
            style={{ background: "linear-gradient(140deg, #1a4da0 0%, #123E86 60%, #0d2e6a 100%)" }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-white/40">Today's Revenue</p>
                <p className="text-[11px] text-white/40 mt-0.5">
                  {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </p>
              </div>
              <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-300 bg-white/10 rounded-full px-2.5 py-1">
                <TrendingUp className="h-3 w-3" />
                +8.2%
              </span>
            </div>
            <div>
              <p className="text-[30px] font-black text-white leading-none">₹42,800</p>
              <p className="text-[12px] text-white/40 mt-1">vs ₹39,560 yesterday</p>
              <div className="mt-3 opacity-70">
                <Sparkline data={sparklineData} />
              </div>
            </div>
          </div>

          {/* Occupancy */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between">
              <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Today's Occupancy</p>
              <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 rounded-full px-2.5 py-1">
                <TrendingUp className="h-3 w-3" />
                +3.2%
              </span>
            </div>
            <div>
              <p className="text-[36px] font-black text-slate-900 leading-none">78<span className="text-[20px] text-slate-400">%</span></p>
              <p className="text-[12px] text-slate-400 mt-1">966 of 1,240 rooms occupied</p>
            </div>
            <div>
              <div className="flex justify-between text-[11px] text-slate-400 mb-1.5">
                <span>Occupancy rate</span><span>78%</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full rounded-full" style={{ width: "78%", background: "#007BFF" }} />
              </div>
            </div>
          </div>

          {/* ADR + RevPAR */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col justify-between gap-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Today's Rate Metrics</p>
            <div className="space-y-4">
              <div>
                <p className="text-[11px] text-slate-400 mb-0.5">Avg. Daily Rate</p>
                <p className="text-[26px] font-black text-slate-900 leading-none">₹2,840</p>
                <p className="text-[11px] text-emerald-500 mt-1 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" /> +₹120 vs yesterday
                </p>
              </div>
              <div className="h-px bg-slate-100" />
              <div>
                <p className="text-[11px] text-slate-400 mb-0.5">RevPAR</p>
                <p className="text-[26px] font-black text-slate-900 leading-none">₹2,215</p>
                <p className="text-[11px] text-emerald-500 mt-1 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" /> +₹95 vs yesterday
                </p>
              </div>
            </div>
          </div>

          {/* Today's activity */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between">
              <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Today's Activity</p>
              <p className="text-[11px] text-slate-300">
                {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center">
                    <LogIn className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="text-[13px] font-medium text-slate-600">Check-ins</span>
                </div>
                <span className="text-[20px] font-black text-slate-900">23</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-lg bg-pink-50 flex items-center justify-center">
                    <LogOut className="h-4 w-4 text-pink-500" />
                  </div>
                  <span className="text-[13px] font-medium text-slate-600">Check-outs</span>
                </div>
                <span className="text-[20px] font-black text-slate-900">18</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-lg bg-amber-50 flex items-center justify-center">
                    <Clock className="h-4 w-4 text-amber-500" />
                  </div>
                  <span className="text-[13px] font-medium text-slate-600">Upcoming</span>
                </div>
                <span className="text-[20px] font-black text-slate-900">134</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Main content row ──────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Left 2/3: today's bookings → chart → payment cards */}
          <div className="col-span-1 lg:col-span-2 flex flex-col gap-5">

            {/* Today's Bookings */}
            <Card className="border-slate-100 shadow-sm">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-[15px] font-bold text-slate-900">Today's Bookings</CardTitle>
                    <CardDescription className="text-[12px] text-slate-400 mt-0.5">All reservations for today</CardDescription>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-green-50 flex items-center justify-center">
                    <Calendar className="h-4 w-4 text-green-600" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-slate-100">
                      <TableHead className="pl-6 text-[11px]">Guest</TableHead>
                      <TableHead className="text-[11px]">Room</TableHead>
                      <TableHead className="hidden md:table-cell text-[11px]">Property</TableHead>
                      <TableHead className="hidden sm:table-cell text-center text-[11px]">Nights</TableHead>
                      <TableHead className="pr-6 text-right text-[11px]">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {todayBookings.map((b) => {
                      const { bg, text, dot } = statusConfig[b.status] ?? {};
                      return (
                        <TableRow key={b.id} className="border-slate-50">
                          <TableCell className="pl-6 py-3">
                            <div className="flex items-center gap-2.5">
                              <div className="h-7 w-7 rounded-full bg-[#EBF4FF] flex items-center justify-center shrink-0 text-[10px] font-bold text-blue-700">
                                {initials(b.guest)}
                              </div>
                              <span className="text-[13px] font-medium text-slate-800 whitespace-nowrap">{b.guest}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-[13px] text-slate-500 py-3">{b.room}</TableCell>
                          <TableCell className="hidden md:table-cell text-[13px] text-slate-400 py-3">{b.property}</TableCell>
                          <TableCell className="hidden sm:table-cell text-center text-[13px] text-slate-500 py-3">{b.nights}</TableCell>
                          <TableCell className="pr-6 text-right py-3">
                            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap ${bg} ${text}`}>
                              <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${dot}`} />
                              {b.status}
                            </span>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Booking Trends */}
            <Card className="border-slate-100 shadow-sm">
              <CardHeader className="pb-0">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-[15px] font-bold text-slate-900">Booking Trends</CardTitle>
                    <CardDescription className="text-[12px] text-slate-400 mt-0.5">Monthly bookings — Jan to Jul</CardDescription>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="flex items-center gap-1.5 text-[11px] text-slate-500">
                        <span className="h-0.5 w-4 rounded-full bg-blue-500 inline-block" />
                        This year
                      </span>
                      <span className="flex items-center gap-1.5 text-[11px] text-slate-400">
                        <span className="h-0.5 w-4 rounded-full bg-slate-300 inline-block" style={{ backgroundImage: "repeating-linear-gradient(90deg,#CBD5E1 0,#CBD5E1 4px,transparent 4px,transparent 8px)" }} />
                        Last year
                      </span>
                    </div>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <TrendingUp className="h-4 w-4 text-blue-600" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={bookingChartData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
                      <defs>
                        <linearGradient id="gradThis" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%"   stopColor="#007BFF" stopOpacity={0.15} />
                          <stop offset="100%" stopColor="#007BFF" stopOpacity={0}    />
                        </linearGradient>
                        <linearGradient id="gradLast" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%"   stopColor="#94A3B8" stopOpacity={0.1} />
                          <stop offset="100%" stopColor="#94A3B8" stopOpacity={0}   />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#94A3B8" }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#94A3B8" }} />
                      <Tooltip content={<ChartTooltip />} />
                      <Area type="monotone" dataKey="lastYear" name="Last year" stroke="#CBD5E1" strokeWidth={2} strokeDasharray="5 4" fillOpacity={1} fill="url(#gradLast)" dot={false} activeDot={{ r: 4, fill: "#CBD5E1" }} />
                      <Area type="monotone" dataKey="thisYear" name="This year" stroke="#007BFF" strokeWidth={2.5} fillOpacity={1} fill="url(#gradThis)" dot={{ r: 4, fill: "white", stroke: "#007BFF", strokeWidth: 2 }} activeDot={{ r: 5, fill: "#007BFF" }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Payment cards — responsive grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {/* Payment Methods donut */}
              <Card className="border-slate-100 shadow-sm">
                <CardHeader className="pb-0">
                  <CardTitle className="text-[15px] font-bold text-slate-900">Payment Methods</CardTitle>
                  <CardDescription className="text-[12px] text-slate-400 mt-0.5">Breakdown by mode · today</CardDescription>
                </CardHeader>
                <CardContent className="pt-4 flex flex-col items-center gap-4">
                  <div className="relative w-full h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={paymentMethods} cx="50%" cy="50%" innerRadius={52} outerRadius={72} paddingAngle={3} dataKey="value" strokeWidth={0}>
                          {paymentMethods.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 10, fontSize: 12 }}
                          formatter={(v) => [`${v}%`, "Share"]}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <p className="text-[22px] font-black text-slate-900">₹42k</p>
                      <p className="text-[10px] text-slate-400 font-medium">Today</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 w-full">
                    {paymentMethods.map((m) => (
                      <div key={m.name} className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ background: m.color }} />
                        <span className="text-[12px] text-slate-500 flex-1">{m.name}</span>
                        <span className="text-[12px] font-bold text-slate-700">{m.value}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Today's Transactions bar chart */}
              <Card className="border-slate-100 shadow-sm">
                <CardHeader className="pb-0">
                  <CardTitle className="text-[15px] font-bold text-slate-900">Today's Transactions</CardTitle>
                  <CardDescription className="text-[12px] text-slate-400 mt-0.5">Amount collected by hour (₹ thousands)</CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="h-40 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={todayTransactions} margin={{ top: 4, right: 4, left: -28, bottom: 0 }} barSize={20}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                        <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#94A3B8" }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#94A3B8" }} />
                        <Tooltip
                          contentStyle={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 10, fontSize: 12 }}
                          formatter={(v) => [`₹${v}k`, "Collected"]}
                        />
                        <Bar dataKey="amount" radius={[5, 5, 0, 0]}>
                          {todayTransactions.map((entry, i) => (
                            <Cell key={i} fill={entry.amount === Math.max(...todayTransactions.map(d => d.amount)) ? "#123E86" : "#007BFF"} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-3 flex items-center justify-between px-1">
                    <p className="text-[11px] text-slate-400">Peak: <span className="font-semibold text-slate-600">3 PM · ₹62k</span></p>
                    <p className="text-[11px] text-slate-400">Total: <span className="font-semibold text-slate-600">₹2,40,000</span></p>
                  </div>
                </CardContent>
              </Card>

            </div>

          </div>

          {/* Right 1/3: Active Tickets + Portfolio */}
          <div className="col-span-1 flex flex-col gap-5">

            {/* Active Tickets */}
            <Card className="border-slate-100 shadow-sm">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-[15px] font-bold text-slate-900">Active Tickets</CardTitle>
                    <CardDescription className="text-[12px] text-slate-400 mt-0.5">Requires attention today</CardDescription>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-amber-50 flex items-center justify-center">
                    <Ticket className="h-4 w-4 text-amber-500" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-1 space-y-2">
                {activeTickets.map((t) => {
                  const { bg, text, Icon } = priorityConfig[t.priority] ?? {};
                  return (
                    <div key={t.id} className="rounded-xl border border-slate-100 p-3.5 hover:border-slate-200 hover:shadow-sm transition-all cursor-pointer">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <p className="text-[13px] font-medium text-slate-800 leading-snug">{t.title}</p>
                        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold shrink-0 ${bg} ${text}`}>
                          <Icon className="h-2.5 w-2.5" />
                          {t.priority}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] text-slate-400">{t.property}</p>
                        <p className="text-[11px] text-slate-300">{t.time}</p>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Portfolio */}
            <Card className="border-slate-100 shadow-sm">
              <CardHeader className="pb-0">
                <CardTitle className="text-[15px] font-bold text-slate-900">Portfolio</CardTitle>
                <CardDescription className="text-[12px] text-slate-400 mt-0.5">Property & people summary</CardDescription>
              </CardHeader>
              <CardContent className="pt-4 space-y-1">
                {portfolio.map(({ label, value, icon: Icon }) => (
                  <div key={label} className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                        <Icon className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="text-[13px] font-medium text-slate-600">{label}</span>
                    </div>
                    <span className="text-[15px] font-black text-slate-900">{fmt(value)}</span>
                  </div>
                ))}
                <div className="pt-1 border-t border-slate-100 mt-1">
                  <div className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-amber-50 flex items-center justify-center shrink-0">
                        <Ticket className="h-4 w-4 text-amber-500" />
                      </div>
                      <span className="text-[13px] font-medium text-slate-600">Active Tickets</span>
                    </div>
                    <span className="text-[15px] font-black text-slate-900">8</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                        <ArrowUpRight className="h-4 w-4 text-slate-500" />
                      </div>
                      <span className="text-[13px] font-medium text-slate-600">Pending Quotations</span>
                    </div>
                    <span className="text-[15px] font-black text-slate-900">23</span>
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>

      </Container>
    </main>
  );
}
