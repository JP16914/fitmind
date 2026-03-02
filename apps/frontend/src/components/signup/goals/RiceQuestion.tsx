import { useFormContext } from "react-hook-form";

export function RiceQuestion() {
  const { register, watch, formState: { errors } } = useFormContext();
  const rice = watch("rice");

  return (
    <div className="space-y-6 px-1">
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-1">Rice Preference</h3>
        <p className="text-sm text-slate-500">How much rice do you usually prefer in your meals?</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {["Less rice", "More rice"].map((option) => (
          <label
            key={option}
            className={`cursor-pointer rounded-2xl border-2 p-6 flex flex-col items-center justify-center transition-all ${rice === option
                ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm"
                : "border-slate-200 bg-white text-slate-600 hover:border-emerald-200 hover:bg-slate-50"
              }`}
          >
            <input
              type="radio"
              value={option}
              className="sr-only"
              {...register("rice")}
            />
            <div className="text-5xl mb-3">{option === "Less rice" ? "🍚" : "🍛"}</div>
            <span className="font-semibold text-center">{option}</span>
          </label>
        ))}
      </div>
      {errors.rice && <p className="text-rose-500 text-sm mt-2">{String(errors.rice.message)}</p>}
    </div>
  );
}
