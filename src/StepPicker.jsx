// A small component that gets everything it needs through props.
// React idea: props are inputs a parent passes down to a child component.
export default function StepPicker({ steps, selectedStep, onSelectStep }) {
  return (
    <div className="step-picker" role="group" aria-label="Step size">
      {/* Turning an array into elements with .map(). Each one needs a unique "key". */}
      {steps.map((step) => (
        <button
          key={step}
          type="button"
          className="step-button"
          aria-pressed={step === selectedStep}
          onClick={() => onSelectStep(step)}
        >
          +{step}
        </button>
      ))}
    </div>
  );
}
