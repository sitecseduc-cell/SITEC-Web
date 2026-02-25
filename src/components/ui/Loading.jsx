import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Hexagon, Loader2 } from 'lucide-react';

export const Spinner = ({ size = 20, className = "" }) => (
    <Loader2 size={size} className={`animate-spin ${className}`} />
);

export const Skeleton = ({ className }) => (
    <div className={`animate-pulse bg-slate-200 dark:bg-slate-700 rounded-md ${className}`}></div>
);

export const TableSkeleton = ({ rows = 5 }) => (
    <div className="space-y-4">
        <div className="flex gap-4 mb-4">
            <Skeleton className="h-4 w-8" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-24" />
        </div>
        {Array.from({ length: rows }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 py-3 border-b border-slate-100 dark:border-slate-800">
                <Skeleton className="h-10 w-10 rounded-full" /> {/* Avatar */}
                <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-48" /> {/* Name */}
                    <Skeleton className="h-3 w-32" /> {/* Subtext */}
                </div>
                <Skeleton className="h-6 w-20 rounded-full" /> {/* Status */}
            </div>
        ))}
    </div>
);

export const CardSkeleton = () => (
    <div className="glass-card p-6 space-y-4">
        <Skeleton className="h-4 w-24" /> {/* Title */}
        <div className="flex items-end justify-between">
            <Skeleton className="h-8 w-32" /> {/* Value */}
            <Skeleton className="h-8 w-8 rounded-full" /> {/* Icon */}
        </div>
        <Skeleton className="h-2 w-full mt-4" /> {/* Progress/Footer */}
    </div>
);

export const ImmersiveLoader = ({ active, messages = [] }) => {
    const [currentMessage, setCurrentMessage] = useState(0);
    const [mounted, setMounted] = useState(false);

    const defaultMessages = [
        "Sincronizando threads assíncronas...",
        "Otimizando queries do banco de dados...",
        "Carregando módulos de interface...",
        "Estabelecendo conexão segura..."
    ];

    const displayMessages = messages.length > 0 ? messages : defaultMessages;

    useEffect(() => {
        setMounted(true);
        if (!active) return;

        const interval = setInterval(() => {
            setCurrentMessage((prev) => (prev + 1) % displayMessages.length);
        }, 2500);

        return () => clearInterval(interval);
    }, [active, displayMessages.length]);

    if (!mounted || !active) return null;

    return createPortal(
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center isolate">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md transition-opacity duration-300" />

            {/* Background Animation */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] animate-pulse" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center gap-8 max-w-sm w-full p-4">

                {/* Spinner Central */}
                <div className="relative">
                    {/* Ring 1 - Static/Slow */}
                    <div className="absolute inset-0 rounded-full border-4 border-slate-200 dark:border-slate-800" />

                    {/* Ring 2 - Spinning */}
                    <div className="w-24 h-24 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin" />

                    {/* Icon - Pulsing */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Hexagon className="w-10 h-10 text-indigo-600 dark:text-indigo-400 animate-pulse" strokeWidth={1.5} />
                    </div>
                </div>

                {/* Text & Progress */}
                <div className="w-full space-y-4 text-center">
                    <div className="h-6 overflow-hidden">
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-300 animate-fadeIn">
                            {displayMessages[currentMessage]}
                        </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 rounded-full animate-loading origin-left" />
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};
