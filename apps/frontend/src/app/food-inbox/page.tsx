"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";

export default function FoodInboxPage() {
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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Food Inbox</h1>
          <p className="text-slate-500 mt-1">Discover personalized recipes and track your nutrition.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Input placeholder="Search recipes..." className="w-full md:w-64" />
          <Button variant="outline" className="shrink-0">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
          </Button>
        </div>
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {[
          { title: "Avocado Quinoa Salad", cals: 420, protein: "15g", target: "Lunch", img: "bg-emerald-100", icon: "M12 21a9 9 0 009-9H3a9 9 0 009 9z" },
          { title: "Grilled Salmon Bowl", cals: 580, protein: "45g", target: "Dinner", img: "bg-orange-100", icon: "M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" },
          { title: "Protein Berry Smoothie", cals: 320, protein: "25g", target: "Breakfast", img: "bg-purple-100", icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" },
          { title: "Turkey Wrap & Veggies", cals: 450, protein: "30g", target: "Lunch", img: "bg-sky-100", icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" },
        ].map((recipe, i) => (
          <motion.div key={i} variants={item}>
            <Card className="h-full overflow-hidden hover:shadow-md transition-shadow group flex flex-col">
              <div className={`h-40 ${recipe.img} flex items-center justify-center relative`}>
                <svg className="w-16 h-16 opacity-30 text-slate-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d={recipe.icon} />
                </svg>
                <div className="absolute top-3 right-3">
                  <Badge variant="secondary" className="bg-white/90 backdrop-blur-md shadow-sm">
                    {recipe.target}
                  </Badge>
                </div>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="line-clamp-1">{recipe.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between pt-0 space-y-4">
                <div className="flex gap-2">
                  <Badge variant="outline" className="border-slate-200">
                    <span className="text-slate-500 mr-1">🔥</span> {recipe.cals} kcal
                  </Badge>
                  <Badge variant="success">
                    <span className="text-emerald-600 mr-1">💪</span> {recipe.protein}
                  </Badge>
                </div>

                <div className="flex gap-2 mt-auto">
                  <Button variant="outline" className="w-full">View</Button>
                  <Button className="w-full">Log Meal</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}

        {/* Empty State / Add custom */}
        <motion.div variants={item}>
          <Card className="h-full hover:border-emerald-500/50 hover:bg-emerald-50/30 transition-colors border-2 border-dashed cursor-pointer">
            <CardContent className="flex flex-col items-center justify-center p-6 h-full text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:text-emerald-500 group-hover:bg-emerald-100 transition-colors">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div>
                <CardTitle className="text-xl">Custom Meal</CardTitle>
                <p className="text-sm text-slate-500 mt-1">Can&apos;t find it? Log a custom meal manually.</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}
