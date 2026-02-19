export function Spinner({ label = 'Loading…' }) {
  return (
    <div className="spinnerWrap" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <div className="helpText">{label}</div>
    </div>
  )
}

