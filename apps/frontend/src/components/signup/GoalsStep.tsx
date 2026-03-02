import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/Button";

// Sub-questions
import { SexQuestion } from "./goals/SexQuestion";
import { WeightQuestion } from "./goals/WeightQuestion";
import { TargetWeightQuestion } from "./goals/TargetWeightQuestion";
import { FoodsQuestion } from "./goals/FoodsQuestion";
import { RiceQuestion } from "./goals/RiceQuestion";
import { VeggieYesNoQuestion } from "./goals/VeggieYesNoQuestion";
import { VeggieMultiQuestion } from "./goals/VeggieMultiQuestion";

export function GoalsStep({ onNext, onBack }: { onNext: () => void, onBack: () => void }) {
  const [slide, setSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const { trigger, watch } = useFormContext();

  const eatVeggies = watch("eatVeggies");

  const slideSequence = [
    { id: "sex", fields: ["sex"], component: SexQuestion },
    { id: "weight", fields: ["weight"], component: WeightQuestion },
    { id: "targetWeight", fields: ["targetWeight"], component: TargetWeightQuestion },
    { id: "foods", fields: ["foods"], component: FoodsQuestion },
    { id: "rice", fields: ["rice"], component: RiceQuestion },
    { id: "eatVeggies", fields: ["eatVeggies"], component: VeggieYesNoQuestion },
    ...(eatVeggies === "Yes" ? [{ id: "veggies", fields: ["veggies"], component: VeggieMultiQuestion }] : []),
  ];

  const handleNext = async () => {
    const currentFields = slideSequence[slide].fields;
    const isValid = await trigger(currentFields);
    if (isValid) {
      if (slide < slideSequence.length - 1) {
        setDirection(1);
        setSlide((s) => s + 1);
      } else {
        onNext();
      }
    }
  };

  const handleBack = () => {
    if (slide > 0) {
      setDirection(-1);
      setSlide((s) => s - 1);
    } else {
      onBack();
    }
  };

  const CurrentComponent = slideSequence[slide].component;

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0,
    }),
  };

  return (
    <div className="w-full relative overflow-hidden flex flex-col h-[480px]">
      <div className="flex justify-between items-center mb-6 px-1">
        <button type="button" onClick={handleBack} className="text-slate-400 hover:text-slate-600 transition-colors p-1 flex items-center gap-1 text-sm font-medium">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back
        </button>
        <div className="flex gap-1.5 items-center">
          {slideSequence.map((_, i) => (
            <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === slide ? "w-6 bg-emerald-500" : i < slide ? "w-2 bg-emerald-200" : "w-2 bg-slate-200"}`} />
          ))}
        </div>
      </div>

      <div className="flex-1 relative w-full">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={slideSequence[slide].id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="absolute inset-0 w-full"
          >
            <CurrentComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="pt-4 border-t border-slate-50 mt-2">
        <Button onClick={handleNext} className="w-full shadow-sm" size="lg">
          {slide === slideSequence.length - 1 ? "Review Answers" : "Next"}
          <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Button>
      </div>
    </div>
  );
}
