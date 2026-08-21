import { Component } from 'react'

/**
 * Keeps one failing section from taking down the whole letter.
 * If a section throws, we show its plain-text fallback instead of a blank page.
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error, info) {
    console.error('[amalia] section failed:', error, info)
  }

  render() {
    if (this.state.failed) {
      return this.props.fallback ?? null
    }
    return this.props.children
  }
}

export default ErrorBoundary
