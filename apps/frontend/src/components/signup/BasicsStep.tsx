import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function BasicsStep({ onNext }: { onNext: () => void }) {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700 block">Full Name</label>
        <Input placeholder="Jane Doe" className="bg-slate-50/50 focus:bg-white" {...register("fullName")} />
        {errors.fullName && <p className="text-xs text-rose-500">{String(errors.fullName.message)}</p>}
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700 block">Email Address</label>
        <Input type="email" placeholder="jane@example.com" className="bg-slate-50/50 focus:bg-white" {...register("email")} />
        {errors.email && <p className="text-xs text-rose-500">{String(errors.email.message)}</p>}
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700 block">Password</label>
        <Input type="password" placeholder="••••••••" className="bg-slate-50/50 focus:bg-white" {...register("password")} />
        {errors.password ? (
          <p className="text-xs text-rose-500">{String(errors.password.message)}</p>
        ) : (
          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Must be at least 8 characters
          </p>
        )}
      </div>

      <Button onClick={onNext} className="w-full mt-8" size="lg">
        Continue
        <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </Button>
    </div>
  );
}
