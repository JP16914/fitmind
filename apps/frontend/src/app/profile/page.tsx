"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ProgressRing } from "@/components/ui/ProgressRing";

export default function ProfilePage() {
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
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
  };

  return (
    <div className="space-y-8">
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Profile Identity Card */}
        <motion.div variants={item} className="md:col-span-1">
          <Card className="h-full relative overflow-hidden text-center flex flex-col items-center p-8 bg-gradient-to-b from-emerald-50 to-white border-emerald-100">
            <div className="absolute top-0 w-full h-32 bg-emerald-500/10"></div>

            <div className="w-28 h-28 rounded-full bg-white p-2 border border-emerald-100 shadow-md z-10 mx-auto mt-8 relative">
              <div className="w-full h-full rounded-full bg-emerald-100 flex items-center justify-center text-4xl text-emerald-600">
                👩🏼
              </div>
              <div className="absolute bottom-0 right-0 w-8 h-8 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-4 z-10">Jane Doe</h2>
            <p className="text-slate-500 mb-6 z-10">jane.doe@example.com</p>

            <div className="flex gap-2 mb-8 z-10">
              <Badge variant="success">Pro Member</Badge>
              <Badge variant="outline">Health Enthusiast</Badge>
            </div>

            <div className="w-full space-y-3 mt-auto z-10">
              <Button className="w-full" variant="outline">Edit Profile</Button>
              <Button className="w-full text-slate-600" variant="ghost">Settings</Button>
            </div>
          </Card>
        </motion.div>

        {/* Goals & Body Metrics */}
        <motion.div variants={item} className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Current Goals</CardTitle>
              <Button variant="ghost" size="sm">Edit</Button>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-4 hover:border-emerald-200 transition-colors">
                <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center text-xl">
                  📉
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Weight Goal</p>
                  <p className="text-xl font-bold text-slate-900">145 lbs</p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-4 hover:border-emerald-200 transition-colors">
                <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center text-xl">
                  🔥
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Daily Calories</p>
                  <p className="text-xl font-bold text-slate-900">2,100 kcal</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Weekly Consistency</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
                <ProgressRing progress={85} size={100} strokeWidth={8} color="text-teal-500" />
                <div className="ml-4">
                  <h3 className="text-lg font-bold text-slate-900">Great job!</h3>
                  <p className="text-sm text-slate-500 max-w-xs">You&apos;ve hit your calorie targets 6/7 days this week.</p>
                </div>
              </div>

              {/* Habit Tracker view */}
              <div className="space-y-4">
                {[
                  { name: "Hit Protein Target", score: 90, color: "bg-emerald-500", w: "w-[90%]" },
                  { name: "Water Intake", score: 75, color: "bg-sky-500", w: "w-[75%]" },
                  { name: "Workout Logs", score: 60, color: "bg-amber-500", w: "w-[60%]" }
                ].map((habit, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-slate-700 font-medium">{habit.name}</span>
                      <span className="text-slate-500">{habit.score}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${habit.score}%` }}
                        transition={{ duration: 1, delay: 0.2 + (i * 0.1) }}
                        className={`${habit.color} h-2 rounded-full`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end p-2 pb-0">
            <Button variant="ghost" className="text-rose-500 hover:text-rose-600 hover:bg-rose-50">
              Sign Out
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
