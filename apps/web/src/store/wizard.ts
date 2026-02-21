import { create } from 'zustand';
import type { WizardStep, StepData } from '@fbc/types';
import { WIZARD_STEPS } from '@fbc/types';

interface StepState<K extends WizardStep = WizardStep> {
  completed: boolean;
  data: StepData[K] | null;
  isDirty: boolean;
}

type StepsMap = {
  [K in WizardStep]: StepState<K>;
};

function createInitialSteps(): StepsMap {
  const steps = {} as StepsMap;
  for (const step of WIZARD_STEPS) {
    (steps as Record<string, StepState>)[step] = {
      completed: false,
      data: null,
      isDirty: false,
    };
  }
  return steps;
}

interface WizardStore {
  brandId:   string | null;
  brandName: string;          // ← populated by WizardHydrator
  hydrated:  boolean;         // ← true once Supabase data has been loaded
  currentStep: WizardStep;
  steps: StepsMap;

  // Actions
  setBrandId:   (id: string) => void;
  setBrandName: (name: string) => void;
  setHydrated:  (hydrated: boolean) => void;
  setStepData:  <K extends WizardStep>(step: K, data: Partial<StepData[K]>) => void;
  markCompleted: (step: WizardStep) => void;
  goToStep:     (step: WizardStep) => void;
  markClean:    (step: WizardStep) => void;
  reset:        () => void;
}

export const useWizardStore = create<WizardStore>((set) => ({
  brandId:     null,
  brandName:   '',
  hydrated:    false,
  currentStep: 'brief',
  steps:       createInitialSteps(),

  setBrandId:   (id)      => set({ brandId: id }),
  setBrandName: (name)    => set({ brandName: name }),
  setHydrated:  (hydrated) => set({ hydrated }),

  setStepData: (step, data) =>
    set((state) => ({
      steps: {
        ...state.steps,
        [step]: {
          ...state.steps[step],
          data: state.steps[step].data
            ? { ...state.steps[step].data, ...data }
            : data,
          isDirty: true,
        },
      },
    })),

  markCompleted: (step) =>
    set((state) => ({
      steps: {
        ...state.steps,
        [step]: { ...state.steps[step], completed: true },
      },
    })),

  goToStep: (step) => set({ currentStep: step }),

  markClean: (step) =>
    set((state) => ({
      steps: {
        ...state.steps,
        [step]: { ...state.steps[step], isDirty: false },
      },
    })),

  reset: () =>
    set({
      brandId:     null,
      brandName:   '',
      hydrated:    false,
      currentStep: 'brief',
      steps:       createInitialSteps(),
    }),
}));
