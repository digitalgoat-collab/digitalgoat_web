import React, { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch() {
    // Handled gracefully by fallback UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen dot-matrix-base flex items-center justify-center p-6">
          <div className="burgundy-card max-w-md w-full rounded-2xl p-8 text-center">
            <h1 className="font-display text-2xl font-bold text-[#F7E8D5]">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm text-[#D8C3C6] leading-relaxed">
              We encountered a temporary issue loading this view. Please reload
              the page to continue.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-cream mt-6 w-full px-5 py-3 text-sm cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
