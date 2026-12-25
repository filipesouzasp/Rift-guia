import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallbackTitle: string;
  fallbackBody: string;
  retryLabel: string;
}

interface State {
  hasError: boolean;
}

export class FirestoreErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Community ErrorBoundary caught:', error.message, info.componentStack);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
          <div className="rounded-2xl bg-[#121B2B] border border-[#FB7185]/35 p-6 text-center space-y-3">
            <AlertTriangle className="w-8 h-8 text-[#FB7185] mx-auto" />
            <h2 className="font-display text-xl font-bold text-white">
              {this.props.fallbackTitle}
            </h2>
            <p className="text-sm text-slate-300 max-w-md mx-auto">
              {this.props.fallbackBody}
            </p>
            <button
              onClick={this.handleRetry}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E6B34B] text-[#0B111C] text-sm font-semibold hover:bg-[#F0C466] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {this.props.retryLabel}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
