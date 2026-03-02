"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-sky-100 rounded-full blur-[100px] opacity-40 z-0"></div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-md z-10"
      >
        <Link href="/" className="flex items-center gap-2 mb-8 text-emerald-600 outline-none w-fit mx-auto">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span className="text-2xl font-extrabold tracking-tight">FitMind</span>
        </Link>
        <Card className="shadow-lg border-slate-100/50 backdrop-blur-sm bg-white/95">
          <CardHeader className="text-center pb-6 border-b border-slate-100">
            <CardTitle className="text-2xl font-bold text-slate-900">Welcome Back</CardTitle>
            <CardDescription className="text-base mt-2">
              Log in to seamlessly track your lifestyle.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-8">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 block">Email Address</label>
                <Input type="email" placeholder="jane@example.com" className="bg-slate-50/50 h-12" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-slate-700 block">Password</label>
                  <Link href="#" className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 outline-none">
                    Forgot password?
                  </Link>
                </div>
                <Input type="password" placeholder="••••••••" className="bg-slate-50/50 h-12" />
              </div>

              <div className="pt-2">
                <Button type="submit" className="w-full text-base font-semibold" size="lg">
                  Log In
                </Button>
              </div>
            </form>

            <div className="mt-8 text-center text-sm text-slate-500">
              New to FitMind?{" "}
              <Link href="/signup" className="text-emerald-600 font-bold hover:underline decoration-2 decoration-emerald-200 underline-offset-4 outline-none transition-all">
                Create an account
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
