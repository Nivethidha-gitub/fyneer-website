export function PageLoader() {
  return (
    <div className="state-screen" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <p>Loading</p>
    </div>
  )
}
