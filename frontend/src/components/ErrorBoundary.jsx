import { Component } from 'react'
import { ErrorState } from './ui/States'

export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error, info) {
    console.error(error, info.componentStack)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return <ErrorState message="This page ran into an unexpected problem." onRetry={() => window.location.reload()} />
  }
}
