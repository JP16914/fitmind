"use client";

import { motion } from "framer-motion";
import { StatCard } from "@/components/ui/StatCard";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function DashboardPage() {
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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <motion.div variants={item}>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Good morning, Jane</h1>
          <p className="text-slate-500 mt-1">Here&apos;s your holistic health summary for today.</p>
        </motion.div>

        <motion.div variants={item} className="flex gap-3">
          <Button variant="outline" size="sm">
            Log Water
          </Button>
          <Button size="sm">
            Start Workout
          </Button>
        </motion.div>
      </div>

      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Active Calories"
          value="450 kcal"
          trend={{ value: 12, label: "from yesterday" }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
            </svg>
          }
        />
        <StatCard
          title="Workout Time"
          value="45m"
          trend={{ value: 5, label: "from yesterday" }}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatCard
          title="Meals Logged"
          value="2 / 3"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          }
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div variants={item} className="lg:col-span-2 space-y-6">
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle>Today&apos;s Workout</CardTitle>
              <Badge variant="success">Scheduled</Badge>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl bg-slate-50 p-6 flex flex-col md:flex-row items-center gap-6 border border-slate-100">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex flex-shrink-0 items-center justify-center text-emerald-600">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-lg font-bold text-slate-900">Full Body HIIT</h3>
                  <p className="text-sm text-slate-500 mt-1">45 mins • Intermediate • Burn ~400 kcal</p>
                </div>
                <Button>Start Now</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle>Nutrition Goal</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center pt-4">
              <ProgressRing progress={65} size={160} strokeWidth={14} color="text-emerald-500" />
              <div className="mt-6 text-center w-full">
                <div className="flex justify-between text-sm mb-2 px-2">
                  <span className="font-medium text-slate-600">Protein</span>
                  <span className="font-bold text-emerald-600">75g</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 mb-4">
                  <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: "45%" }}></div>
                </div>

                <div className="flex justify-between text-sm mb-2 px-2">
                  <span className="font-medium text-slate-600">Carbs</span>
                  <span className="font-bold text-amber-500">120g</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div className="bg-amber-400 h-2.5 rounded-full" style={{ width: "60%" }}></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
