import { useFormContext } from "react-hook-form";
import { useEffect } from "react";

export function VeggieYesNoQuestion() {
  const { register, watch, setValue, formState: { errors } } = useFormContext();
  const eatVeggies = watch("eatVeggies");

  // Clear sub-selection if they explicitly pick "No"
  useEffect(() => {
    if (eatVeggies === "No") {
      setValue("veggies", []);
    }
  }, [eatVeggies, setValue]);

  return (
    <div className="space-y-6 px-1">
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-1">Do you eat vegetables?</h3>
        <p className="text-sm text-slate-500">We&apos;ll customize your meal plan options.</p>
      </div>

      <div className="space-y-4">
        {["Yes", "No"].map((option) => (
          <label
            key={option}
            className={`cursor-pointer rounded-2xl border-2 px-5 py-5 flex items-center gap-4 transition-all ${eatVeggies === option
                ? "border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm"
                : "border-slate-200 bg-white text-slate-600 hover:border-emerald-200 hover:bg-slate-50"
              }`}
          >
            <input
              type="radio"
              value={option}
              className="sr-only"
              {...register("eatVeggies")}
            />
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${eatVeggies === option ? "border-emerald-500" : "border-slate-300"}`}>
              {eatVeggies === option && <div className="w-3 h-3 bg-emerald-500 rounded-full" />}
            </div>
            <span className="font-semibold text-lg">{option === "Yes" ? "Yes, I eat vegetables" : "No, skip the greens"}</span>
            <div className="ml-auto text-3xl">
              {option === "Yes" ? "🥗" : "🚫"}
            </div>
          </label>
        ))}
      </div>
      {errors.eatVeggies && <p className="text-rose-500 text-sm mt-2">{String(errors.eatVeggies.message)}</p>}
    </div>
  );
}
