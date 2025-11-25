function TextField({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  required,
  minLength,
}) {
  return (
    <label>
      <span>{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        minLength={minLength}
      />
    </label>
  )
}

export default TextField

