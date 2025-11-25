function CheckboxField({ checked, onChange, children, required }) {
  return (
    <label className="checkbox">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        required={required}
      />
      <span>{children}</span>
    </label>
  )
}

export default CheckboxField

