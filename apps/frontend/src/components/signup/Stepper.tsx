import { motion } from "framer-motion";

export function Stepper({ currentStep }: { currentStep: number }) {
  const steps = ["Basics", "Goals", "Ready"];
  return (
    <div className="flex justify-between relative w-full pt-2">
      <div className="absolute top-1/2 left-0 w-full h-[2px] bg-slate-100 -z-10 -translate-y-1/2 rounded-full mt-2"></div>
      {steps.map((step, i) => {
        const isActive = i === currentStep;
        const isPast = i < currentStep;
        return (
          <div key={i} className="flex flex-col items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-300 ${isActive
                  ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/20"
                  : isPast
                    ? "bg-emerald-100 text-emerald-600"
                    : "bg-white border-2 border-slate-200 text-slate-400"
                }`}
            >
              {isPast ? "✓" : i + 1}
            </div>
            <span
              className={`text-xs font-medium transition-colors duration-300 ${isActive || isPast ? "text-emerald-700" : "text-slate-400"
                }`}
            >
              {step}
            </span>
          </div>
        );
      })}
    </div>
  );
}
