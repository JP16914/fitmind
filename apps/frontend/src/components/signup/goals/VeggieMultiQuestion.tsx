import { useFormContext } from "react-hook-form";

const VEG_OPTIONS = [
  { id: "broccoli", label: "Broccoli", icon: "🥦" },
  { id: "spinach", label: "Spinach", icon: "🥬" },
  { id: "carrot", label: "Carrot", icon: "🥕" },
  { id: "tomato", label: "Tomato", icon: "🍅" },
  { id: "cucumber", label: "Cucumber", icon: "🥒" },
  { id: "lettuce", label: "Lettuce", icon: "🥗" },
  { id: "bell_pepper", label: "Bell Pepper", icon: "🫑" },
  { id: "onion", label: "Onion", icon: "🧅" },
  { id: "mushroom", label: "Mushroom", icon: "🍄" },
  { id: "corn", label: "Corn", icon: "🌽" },
  { id: "eggplant", label: "Eggplant", icon: "🍆" },
  { id: "potato", label: "Potato", icon: "🥔" },
];

export function VeggieMultiQuestion() {
  const { watch, setValue, formState: { errors } } = useFormContext();
  const selectedVeggies = watch("veggies") || [];

  const toggleVeggie = (vegId: string) => {
    if (selectedVeggies.includes(vegId)) {
      setValue("veggies", selectedVeggies.filter((id: string) => id !== vegId), { shouldValidate: true });
    } else {
      setValue("veggies", [...selectedVeggies, vegId], { shouldValidate: true });
    }
  };

  return (
    <div className="space-y-4 px-1 h-full flex flex-col">
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-1">Pick your veggies</h3>
        <p className="text-sm text-slate-500">Select all the vegetables you enjoy.</p>
      </div>

      <div className="flex-1 overflow-y-auto pr-1 pb-1 -mx-1 px-1">
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {VEG_OPTIONS.map((veg) => {
            const isSelected = selectedVeggies.includes(veg.id);
            return (
              <button
                key={veg.id}
                type="button"
                onClick={() => toggleVeggie(veg.id)}
                className={`p-2 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${isSelected
                    ? "border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm"
                    : "border-slate-100 bg-white text-slate-600 hover:border-emerald-200 hover:bg-slate-50"
                  }`}
              >
                <div className="text-2xl mb-1">{veg.icon}</div>
                <span className="text-xs font-semibold text-center leading-tight">{veg.label}</span>
              </button>
            )
          })}
        </div>
      </div>
      {errors.veggies && <p className="text-rose-500 text-sm mt-1">{String(errors.veggies.message)}</p>}
    </div>
  );
}
