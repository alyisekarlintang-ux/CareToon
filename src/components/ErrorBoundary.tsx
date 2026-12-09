import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
  };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application error caught by boundary:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F7FAFD] px-6 text-center text-[#1F3A70]">
          <div className="max-w-md rounded-3xl bg-white border border-[#D6E4F5] p-8 shadow-sm">
            <h1 className="font-display text-2xl font-extrabold mb-3">
              Terjadi Gangguan Koneksi
            </h1>
            <p className="text-sm text-[#2C4470] mb-6 leading-relaxed">
              Maaf, terjadi kendala saat memuat data. Silakan muat ulang halaman untuk mencoba lagi.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-2xl bg-[#FFC93C] text-[#1F3A70] font-extrabold text-sm hover:bg-[#FFD35C] transition-colors cursor-pointer"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
