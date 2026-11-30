import { Component, type ErrorInfo, type ReactNode } from 'react'

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(err: Error, info: ErrorInfo) { console.error(err, info.componentStack) }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="state-screen" role="alert">
        <h1>Something went wrong</h1>
        <p>The page failed to load. Check your connection and try again.</p>
        <button className="btn btn-primary" onClick={() => window.location.reload()}>Reload page</button>
      </div>
    )
  }
}
