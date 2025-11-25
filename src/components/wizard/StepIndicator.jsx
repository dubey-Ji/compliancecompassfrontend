const StepIndicator = ({ steps, currentIndex }) => {
  return (
    <div className="wizard-stepper">
      {steps.map((step, index) => {
        const state =
          index === currentIndex
            ? 'active'
            : index < currentIndex
              ? 'complete'
              : 'upcoming'
        return (
          <div
            key={step.id}
            className={`wizard-stepper__item wizard-stepper__item--${state}`}
          >
            <div className="wizard-stepper__circle">
              {state === 'complete' ? '✓' : index + 1}
            </div>
            <span>Step {index + 1}</span>
            <strong>{step.shortLabel || step.title}</strong>
          </div>
        )
      })}
    </div>
  )
}

export default StepIndicator

