"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function HistoryPage() {
  const [filter, setFilter] = useState("all");

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, x: -15 },
    show: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
  };

  const timelineData = [
    { date: "Today", type: "workout", title: "Full Body Form Focus", time: "8:00 AM", desc: "45 mins • Scored 85/100", id: 1 },
    { date: "Today", type: "food", title: "Avocado Quinoa Salad", time: "12:30 PM", desc: "420 kcal • 15g Protein", id: 2 },
    { date: "Yesterday", type: "workout", title: "Upper Body Strength", time: "5:30 PM", desc: "60 mins • Scored 92/100", id: 3 },
    { date: "Yesterday", type: "food", title: "Grilled Salmon Bowl", time: "7:00 PM", desc: "580 kcal • 45g Protein", id: 4 },
    { date: "Yesterday", type: "food", title: "Protein Berry Smoothie", time: "8:15 AM", desc: "320 kcal • 25g Protein", id: 5 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">History</h1>
          <p className="text-slate-500 mt-1">Review your past workouts and meals.</p>
        </div>
        <div className="flex gap-2">
          <Button variant={filter === "all" ? "default" : "outline"} onClick={() => setFilter("all")} size="sm">All</Button>
          <Button variant={filter === "workout" ? "default" : "outline"} onClick={() => setFilter("workout")} size="sm">Workouts</Button>
          <Button variant={filter === "food" ? "default" : "outline"} onClick={() => setFilter("food")} size="sm">Meals</Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <motion.div variants={container} initial="hidden" animate="show" className="divide-y divide-slate-100">
            {timelineData
              .filter(n => filter === "all" || n.type === filter)
              .map((entry, idx, arr) => (
                <motion.div key={entry.id} variants={item} className="p-6 hover:bg-slate-50 transition-colors flex gap-6">
                  {/* Timeline Line/Dot */}
                  <div className="flex flex-col items-center relative z-0 mt-1">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm z-10 ${entry.type === 'workout' ? 'bg-indigo-100 text-indigo-600' : 'bg-emerald-100 text-emerald-600'}`}>
                      {entry.type === 'workout' ? (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      )}
                    </div>
                    {idx !== arr.length - 1 && (
                      <div className="w-0.5 bg-slate-200 absolute top-10 bottom-[-24px] z-0"></div>
                    )}
                  </div>

                  <div className="flex-1 py-1">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-2 mb-1">
                      <h3 className="text-lg font-bold text-slate-900 leading-tight tracking-tight">{entry.title}</h3>
                      <div className="flex gap-2 items-center text-sm text-slate-500 font-medium whitespace-nowrap">
                        <span>{entry.date}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                        <span>{entry.time}</span>
                      </div>
                    </div>

                    <p className="text-slate-600">{entry.desc}</p>

                    <div className="mt-4 flex gap-2">
                      <Badge variant={entry.type === 'workout' ? 'secondary' : 'outline'}>
                        {entry.type === 'workout' ? 'Form Data' : 'Macros'}
                      </Badge>
                      <Button variant="ghost" size="sm" className="h-6 text-xs text-slate-500 ml-auto px-2">
                        View Details
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
          </motion.div>
        </CardContent>
      </Card>

      {/* Load More Button */}
      <div className="flex justify-center">
        <Button variant="outline" className="w-full md:w-auto">Load More Activity</Button>
      </div>
    </div>
  );
}
