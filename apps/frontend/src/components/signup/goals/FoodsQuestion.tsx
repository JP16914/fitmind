import { useFormContext } from "react-hook-form";

const FOOD_OPTIONS = [
  { id: "fish", label: "Fish", icon: "🐟" },
  { id: "chicken", label: "Chicken", icon: "🍗" },
  { id: "pork", label: "Pork", icon: "🥩" },
  { id: "beef", label: "Beef", icon: "🥩" },
  { id: "eggs", label: "Eggs", icon: "🍳" },
  { id: "tofu", label: "Tofu", icon: "🧊" },
  { id: "beans", label: "Beans/Lentils", icon: "🫘" },
  { id: "dairy", label: "Dairy", icon: "🥛" },
  { id: "nuts", label: "Nuts", icon: "🌰" },
];

export function FoodsQuestion() {
  const { watch, setValue, formState: { errors } } = useFormContext();
  const selectedFoods = watch("foods") || [];

  const toggleFood = (foodId: string) => {
    if (selectedFoods.includes(foodId)) {
      setValue("foods", selectedFoods.filter((id: string) => id !== foodId), { shouldValidate: true });
    } else {
      setValue("foods", [...selectedFoods, foodId], { shouldValidate: true });
    }
  };

  return (
    <div className="space-y-4 px-1 h-full flex flex-col">
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-1">Proteins & Foods</h3>
        <p className="text-sm text-slate-500">Which foods do you want to eat? (Select all that apply)</p>
      </div>

      <div className="flex-1 overflow-y-auto pr-1 pb-1 -mx-1 px-1">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {FOOD_OPTIONS.map((food) => {
            const isSelected = selectedFoods.includes(food.id);
            return (
              <button
                key={food.id}
                type="button"
                onClick={() => toggleFood(food.id)}
                className={`p-3 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${isSelected
                    ? "border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm"
                    : "border-slate-100 bg-white text-slate-600 hover:border-emerald-200 hover:bg-slate-50"
                  }`}
              >
                <div className="text-3xl mb-1">{food.icon}</div>
                <span className="text-xs font-semibold">{food.label}</span>
              </button>
            )
          })}
        </div>
      </div>
      {errors.foods && <p className="text-rose-500 text-sm">{String(errors.foods.message)}</p>}
    </div>
  );
}
