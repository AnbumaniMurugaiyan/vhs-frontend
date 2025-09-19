import { Button } from 'antd/lib';
import { Component, ReactNode } from 'react';

interface ErrorBoundaryProps {
  onReset: () => void;
  children: ReactNode | null;
}

interface ErrorBoundaryState {
  error: unknown;
  errorInfo: unknown;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { error: null, errorInfo: null };
  }

  componentDidCatch(error: unknown, errorInfo: unknown) {
    this.setState({ error, errorInfo });
  }

  render() {
    const { error } = this.state;
    const { onReset, children } = this.props;

    if (error) {
      return (
        <div className="h-[100vh] w-[100vw] flex justify-center items-center">
          <div>
            <h3 className="text-[#f59e0b] text-2xl pb-3 font-bold">Whoops!</h3>
            <p className="text-[#1f2937] text-xl pb-2">
              Stuck in a blind spot. Reload to see the magic or Go back to home!
            </p>
            <div className="flex">
              <div>
                <Button onClick={onReset}>Reload</Button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return children;
  }
}

export default ErrorBoundary;
