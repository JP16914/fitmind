import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema, SignupFormData } from "./schema";
import { Stepper } from "./Stepper";
import { BasicsStep } from "./BasicsStep";
import { GoalsStep } from "./GoalsStep";
import { ReadyStep } from "./ReadyStep";

export function SignupWizard() {
  const [step, setStep] = useState(0); // 0: Basics, 1: Goals, 2: Ready

  const methods = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema) as any,
    mode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      foods: [],
      veggies: [],
    },
  });

  const goNext = async () => {
    if (step === 0) {
      const valid = await methods.trigger(["fullName", "email", "password"]);
      if (valid) setStep(1);
    } else if (step === 1) {
      setStep(2);
    }
  };

  const goBack = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <FormProvider {...methods}>
      <div className="w-full">
        <Stepper currentStep={step} />
        <div className="mt-4">
          {step === 0 && <BasicsStep onNext={goNext} />}
          {step === 1 && <GoalsStep onNext={goNext} onBack={goBack} />}
          {step === 2 && <ReadyStep onBack={goBack} />}
        </div>
      </div>
    </FormProvider>
  );
}
