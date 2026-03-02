import { useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export function ReadyStep({ onBack }: { onBack: () => void }) {
  const { getValues } = useFormContext();
  const router = useRouter();
  const values = getValues();

  const handleFinish = () => {
    // Navigate to dashboard
    router.push("/dashboard");
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 scale-110 shadow-inner">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">You&apos;re all set!</h3>
        <p className="text-sm text-slate-500 mb-6">Here&apos;s a quick summary of your profile.</p>
      </div>

      <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 space-y-4 shadow-sm">
        <div className="flex justify-between items-center border-b border-slate-200/60 pb-3">
          <span className="text-slate-500 text-sm font-medium">Name</span>
          <span className="text-slate-900 font-semibold text-sm">{values.fullName}</span>
        </div>
        <div className="flex justify-between items-center border-b border-slate-200/60 pb-3">
          <span className="text-slate-500 text-sm font-medium">Sex</span>
          <span className="text-slate-900 font-semibold text-sm">{values.sex}</span>
        </div>
        <div className="flex justify-between items-center border-b border-slate-200/60 pb-3">
          <span className="text-slate-500 text-sm font-medium">Goal</span>
          <span className="text-slate-900 font-semibold text-sm">{values.weight} lbs ➔ {values.targetWeight} lbs</span>
        </div>
        <div className="flex justify-between items-center border-b border-slate-200/60 pb-3">
          <span className="text-slate-500 text-sm font-medium">Diet Focus</span>
          <span className="text-slate-900 font-semibold text-sm capitalize">{values.foods?.join(", ")}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-500 text-sm font-medium">Veggies</span>
          <span className="text-slate-900 font-semibold text-sm">
            {values.eatVeggies === "Yes" ? `${values.veggies?.length} selected` : "None"}
          </span>
        </div>
      </div>

      <div className="pt-4 flex gap-3">
        <Button variant="outline" className="w-full" onClick={onBack}>Edit Answers</Button>
        <Button onClick={handleFinish} className="w-full">Finish</Button>
      </div>
    </div>
  );
}
