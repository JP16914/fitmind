import { useFormContext } from "react-hook-form";

export function SexQuestion() {
  const { register, watch, formState: { errors } } = useFormContext();
  const sex = watch("sex");

  return (
    <div className="space-y-6 px-1">
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-1">What is your sex?</h3>
        <p className="text-sm text-slate-500">This helps us calculate your baseline metabolic rate.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {["Male", "Female"].map((option) => (
          <label
            key={option}
            className={`cursor-pointer rounded-2xl border-2 p-6 flex flex-col items-center justify-center transition-all ${sex === option
                ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm"
                : "border-slate-200 bg-white text-slate-600 hover:border-emerald-200 hover:bg-slate-50"
              }`}
          >
            <input
              type="radio"
              value={option}
              className="sr-only"
              {...register("sex")}
            />
            <div className="text-5xl mb-3">{option === "Male" ? "👨🏽" : "👩🏼"}</div>
            <span className="font-semibold text-lg">{option}</span>
          </label>
        ))}
      </div>
      {errors.sex && <p className="text-rose-500 text-sm mt-2">{String(errors.sex.message)}</p>}
    </div>
  );
}
