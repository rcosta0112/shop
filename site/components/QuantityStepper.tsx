"use client";

type QuantityStepperProps = {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
};

// Site-local primitive — no cataplasma.net equivalent (per development-plan.md Part B step 2).
export function QuantityStepper({ quantity, onChange, min = 1 }: QuantityStepperProps) {
  return (
    <div className="inline-flex items-center gap-sm">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, quantity - 1))}
        className="h-8 w-8 rounded-sm border border-accent bg-accent text-label text-icon-inverse"
      >
        −
      </button>
      <span aria-live="polite" className="w-6 text-center text-body-strong text-inverse">
        {quantity}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(quantity + 1)}
        className="h-8 w-8 rounded-sm border border-accent bg-accent text-label text-icon-inverse"
      >
        +
      </button>
    </div>
  );
}
