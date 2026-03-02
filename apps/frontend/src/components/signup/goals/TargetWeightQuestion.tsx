import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/Input";

export function TargetWeightQuestion() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-6 px-1">
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-1">Goal Weight</h3>
        <p className="text-sm text-slate-500">What weight (in lbs) are you aiming for?</p>
      </div>

      <div className="pt-6">
        <div className="relative max-w-[200px] mx-auto">
          <Input
            type="number"
            placeholder="140"
            className="text-center text-4xl font-extrabold py-8 bg-slate-50/50 shadow-inner focus:bg-white"
            {...register("targetWeight")}
          />
          <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 font-bold">lbs</span>
        </div>
        {errors.targetWeight && <p className="text-rose-500 text-sm text-center mt-4">{String(errors.targetWeight.message)}</p>}
      </div>
    </div>
  );
}
