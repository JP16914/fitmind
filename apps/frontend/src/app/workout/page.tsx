"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";

export default function WorkoutPage() {
  const [isTracking, setIsTracking] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Workout</h1>
          <p className="text-slate-500 mt-1">Track your movement and correct your form.</p>
        </div>
        <Button
          variant={isTracking ? "destructive" : "default"}
          onClick={() => setIsTracking(!isTracking)}
        >
          {isTracking ? "End Workout" : "Start Live Tracking"}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="h-full min-h-[400px] flex flex-col overflow-hidden relative border-2 border-slate-200">
            <CardHeader className="bg-white/90 backdrop-blur-md z-10 border-b border-slate-100 absolute top-0 w-full">
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${isTracking ? "bg-rose-500 animate-pulse" : "bg-slate-300"}`} />
                  Camera Feed
                </CardTitle>
                <div className="flex gap-2">
                  <Badge variant="outline">Squats</Badge>
                  <Badge variant={isTracking ? "default" : "secondary"}>
                    {isTracking ? "Recording" : "Ready"}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 bg-slate-900 flex items-center justify-center p-0 pt-[72px]">
              {isTracking ? (
                <div className="relative w-full h-full flex items-center justify-center bg-slate-800">
                  {/* Placeholder for actual camera feed */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 flex items-center justify-center text-slate-500"
                  >
                    <svg className="w-16 h-16 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </motion.div>

                  {/* Overlay Form Feedback Mock */}
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-xl text-sm font-semibold border border-white/10">
                    Depth: Good
                  </div>
                  <div className="absolute top-4 right-4 bg-emerald-500/90 text-white px-4 py-2 rounded-xl text-lg font-bold shadow-lg shadow-emerald-500/20">
                    Reps: 12
                  </div>
                  <div className="absolute bottom-4 inset-x-4">
                    <div className="bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10 text-emerald-400 font-medium text-center">
                      Keep your chest up!
                    </div>
                  </div>
                </div>
              ) : (
                <EmptyState
                  title="Camera Not Active"
                  description="Start live tracking to enable camera feed and form analysis."
                  icon={
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  }
                />
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Form Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center py-6">
                <div className="text-6xl font-black text-emerald-500 mb-2">
                  {isTracking ? "85" : "--"}
                </div>
                <div className="text-sm font-medium text-slate-500">Out of 100</div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100 mt-2">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600 font-medium">Knee Alignment</span>
                    <span className="text-slate-900 font-bold">Good</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-emerald-500 h-2 rounded-full w-[90%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600 font-medium">Depth</span>
                    <span className="text-amber-600 font-bold">Needs Work</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-amber-400 h-2 rounded-full w-[65%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600 font-medium">Back Angle</span>
                    <span className="text-slate-900 font-bold">Excellent</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-teal-500 h-2 rounded-full w-[95%]"></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Today&apos;s Plan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: "Barbell Squats", sets: "4x10", done: true },
                { name: "Romanian Deadlifts", sets: "3x12", done: false },
                { name: "Bulgarian Split Squats", sets: "3x10", done: false }
              ].map((exercise, i) => (
                <div key={i} className={`flex items-center justify-between p-3 rounded-xl border ${exercise.done ? "bg-emerald-50 border-emerald-100 text-emerald-800" : "bg-white border-slate-100 text-slate-700"}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded flex items-center justify-center border ${exercise.done ? "bg-emerald-500 border-emerald-500 text-white" : "border-slate-300"}`}>
                      {exercise.done && (
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className="font-medium text-sm">{exercise.name}</span>
                  </div>
                  <span className={`text-xs font-bold ${exercise.done ? "text-emerald-700" : "text-slate-500"}`}>{exercise.sets}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
