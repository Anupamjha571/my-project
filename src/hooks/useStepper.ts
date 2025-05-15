import { useEffect, useRef, useState } from 'react';

type UseStepperOptions = {
  interval?: number;
};

export function useStepper<T>(data: T[], options?: UseStepperOptions): number {
  const { interval = 4000 } = options || {};

  const [currentStep, setCurrentStep] = useState(1);
  const directionRef = useRef<1 | -1>(1);
  const stepsRef = useRef(data?.length);

  useEffect(() => {
    stepsRef.current = data?.length;
    if (data?.length <= 1) return;

    const intervalId = setInterval(() => {
      setCurrentStep((prevStep) => {
        const nextStep = prevStep + directionRef.current;

        if (nextStep > stepsRef.current) {
          directionRef.current = -1;
          return stepsRef.current - 1;
        }

        if (nextStep < 1) {
          directionRef.current = 1;
          return 2;
        }

        return nextStep;
      });
    }, interval);

    return () => clearInterval(intervalId);
  }, [data, interval]);

  return currentStep;
}
