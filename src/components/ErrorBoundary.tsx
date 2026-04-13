import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="h-screen w-screen bg-neutral-900 flex flex-col items-center justify-center p-8 text-center">
          <h1 className="text-4xl font-black text-red-500 mb-4 uppercase italic">System Error</h1>
          <div className="bg-black/60 p-6 rounded-xl border border-red-500/20 max-w-2xl w-full overflow-auto">
            <p className="text-neutral-400 font-mono text-sm break-all">
              {this.state.error?.message || 'An unexpected error occurred.'}
            </p>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="mt-8 bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-orange-500 hover:text-white transition-colors"
          >
            Restart Application
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
