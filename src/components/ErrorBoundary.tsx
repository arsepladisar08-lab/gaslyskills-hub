import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Terjadi kesalahan tampilan yang tidak terduga.'
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Gaslyskills Hub ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-bg-base text-text-primary px-4 py-12">
          <div className="max-w-md w-full rounded-2xl border border-border-subtle bg-surface p-7 text-center space-y-4 saas-card">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-status-danger-bg text-status-danger-text flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" aria-hidden="true" />
            </div>
            <h1 className="font-display font-extrabold text-xl text-text-primary">
              Halaman sempat mengalami gangguan
            </h1>
            <p className="text-sm text-text-secondary leading-relaxed">
              Tenang, data kamu tetap aman. Klik tombol di bawah untuk memulihkan tampilan secara
              instan.
            </p>
            <div className="flex items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, message: '' });
                  window.location.hash = '#';
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Kembali ke Beranda</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
