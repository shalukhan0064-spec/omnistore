export default function Field({ label, error, hint, children, id }) {
  return (
    <div className={'field' + (error ? ' has-error' : '')}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? <small className="error" id={id + '-err'} role="alert">{error}</small> : hint ? <small className="muted">{hint}</small> : null}
    </div>
  )
}