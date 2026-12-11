import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
  label: string;
}

interface ErrorBoundaryState {
  failed: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error(`Error en «${this.props.label}»`, error, info.componentStack);
  }

  render(): ReactNode {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="glass mx-auto my-16 max-w-md rounded-2xl p-6 text-center">
        <p className="font-serif text-xl text-starlight">Esta página no pudo abrirse.</p>
        <button
          type="button"
          onClick={() => this.setState({ failed: false })}
          className="mt-4 min-h-11 rounded-full border border-lavender/40 px-5 text-sm text-lavender hover:bg-lavender/10"
        >
          Intentarlo de nuevo
        </button>
      </div>
    );
  }
}
