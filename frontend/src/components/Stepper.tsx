import { Check } from 'lucide-react';
import { STEPS } from '../utils/constants';
import { useAppStore } from '../store/useAppStore';

export function Stepper() {
  const { currentStep } = useAppStore();

  return (
    <div className="py-6">
      <nav aria-label="Progress">
        <ol className="flex items-center justify-center">
          {STEPS.map((step, stepIdx) => (
            <li
              key={step.id}
              className={`${stepIdx !== STEPS.length - 1 ? 'pr-8 sm:pr-20' : ''} relative`}
            >
              {step.id < currentStep ? (
                <>
                  <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="h-0.5 w-full bg-primary-600" />
                  </div>
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-primary-600">
                    <Check className="h-5 w-5 text-white" />
                  </div>
                </>
              ) : step.id === currentStep ? (
                <>
                  <div
                    className="absolute inset-0 flex items-center"
                    aria-hidden="true"
                  >
                    <div className="h-0.5 w-full bg-gray-200" />
                  </div>
                  <div
                    className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary-600 bg-white"
                    aria-current="step"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-primary-600" />
                  </div>
                </>
              ) : (
                <>
                  <div
                    className="absolute inset-0 flex items-center"
                    aria-hidden="true"
                  >
                    <div className="h-0.5 w-full bg-gray-200" />
                  </div>
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-300 bg-white">
                    <span className="h-2.5 w-2.5 rounded-full bg-transparent" />
                  </div>
                </>
              )}
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-gray-500">
                {step.title}
              </span>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
