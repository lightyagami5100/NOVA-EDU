import React, { Component, ErrorInfo, ReactNode } from 'react';
import { IconAlertTriangle } from '@tabler/icons-react';

interface Props {
    children?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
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
                <div className="flex h-screen w-full flex-col items-center justify-center bg-[#030305] text-red-500 font-mono">
                    <div className="relative border border-red-500/50 bg-[#0f0000] p-8 rounded-lg shadow-[0_0_50px_rgba(255,0,0,0.2)] max-w-md text-center">
                        <div className="flex justify-center mb-4 text-red-600 animate-pulse">
                            <IconAlertTriangle size={64} stroke={1.5} />
                        </div>

                        <h1 className="text-3xl font-bold mb-2 tracking-widest uppercase text-red-500 text-glow-red">
                            SYSTEM FAILURE
                        </h1>

                        <div className="h-px w-full bg-red-900/50 my-4" />

                        <p className="mb-6 text-red-400/80 text-sm">
                            CRITICAL ERROR DETECTED IN NEURAL LINK.
                            <br />
                            The interface has encountered an unrecoverable exception.
                        </p>

                        <div className="bg-black/50 p-4 rounded border border-red-900/30 text-left mb-6 overflow-auto max-h-32 text-xs text-red-300 font-mono">
                            {this.state.error?.toString()}
                        </div>

                        <button
                            className="px-6 py-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-200 uppercase tracking-wider text-sm font-bold shadow-[0_0_15px_rgba(255,0,0,0.3)] hover:shadow-[0_0_25px_rgba(255,0,0,0.6)]"
                            onClick={() => window.location.reload()}
                        >
                            REBOOT SYSTEM
                        </button>

                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-50" />
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-50" />
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
