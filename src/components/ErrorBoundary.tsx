import { Component, type ReactNode } from "react";

interface Props { children: ReactNode; resetKey: string }
interface State { failed: boolean; key: string }

/** Keeps one broken screen from blanking the whole app. Switching tabs resets it. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false, key: this.props.resetKey };
  static getDerivedStateFromError() { return { failed: true }; }
  static getDerivedStateFromProps(p: Props, s: State) {
    return p.resetKey !== s.key ? { failed: false, key: p.resetKey } : null;
  }
  componentDidCatch(e: unknown) { console.error(e); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="px-4 py-10 text-center">
        <p className="font-semibold">This screen hit a problem.</p>
        <p className="mt-1 text-sm text-muted-foreground">Switch tabs, or reload.</p>
        <button onClick={() => location.reload()} className="mt-4 min-h-[44px] rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground">Reload</button>
      </div>
    );
  }
}
