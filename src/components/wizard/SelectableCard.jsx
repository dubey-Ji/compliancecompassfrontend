const SelectableCard = ({
  label,
  description,
  icon,
  value,
  selected,
  onSelect,
  isMulti = false,
}) => {
  return (
    <button
      type="button"
      className={`wizard-card ${selected ? 'wizard-card--selected' : ''} ${
        isMulti ? 'wizard-card--multi' : ''
      }`}
      onClick={() => onSelect(value)}
      aria-pressed={selected}
    >
      {(icon || label) && (
        <div className="wizard-card__icon" aria-hidden="true">
          {icon || (
            <span aria-hidden="true" className="wizard-card__fallback">
              {label
                .split(' ')
                .slice(0, 2)
                .map((token) => token[0])
                .join('')
                .toUpperCase()}
            </span>
          )}
        </div>
      )}
      <div className="wizard-card__body">
        <span className="wizard-card__label">{label}</span>
        {description && (
          <span className="wizard-card__description">{description}</span>
        )}
      </div>
      {isMulti && selected && (
        <span className="wizard-card__check" aria-hidden="true">
          ✓
        </span>
      )}
    </button>
  )
}

export default SelectableCard

