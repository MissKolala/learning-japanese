type StateCheckboxProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  checkedText: string
  uncheckedText: string
}

export function StateCheckbox({ checked, onChange, label, checkedText, uncheckedText }: StateCheckboxProps) {
  return (
    <label className="flex min-h-11 w-24 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 hover:bg-coral-50/60">
      <input
        type="checkbox"
        className="size-6 cursor-pointer accent-n5-fg"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        aria-label={label}
      />
      <span aria-hidden="true" className={`text-center text-xs font-medium ${checked ? 'text-n5-fg' : 'text-ink-soft'}`}>
        {checked ? checkedText : uncheckedText}
      </span>
    </label>
  )
}
