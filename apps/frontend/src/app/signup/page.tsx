"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SignupWizard } from "@/components/signup/SignupWizard";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-100 rounded-full blur-[100px] opacity-50 z-0"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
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
          <CardHeader className="text-center pb-2 border-b-0 space-y-1">
            <CardTitle className="text-2xl font-bold mt-2">Create your account</CardTitle>
            <CardDescription className="text-base">
              Start your journey to a healthier, happier you.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-2">
            <SignupWizard />
            <div className="mt-8 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link href="/login" className="text-emerald-600 font-semibold hover:underline decoration-emerald-500/30 underline-offset-4">
                Log in
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
