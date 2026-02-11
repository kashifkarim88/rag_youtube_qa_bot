"use client";
import { useState } from "react";

interface TranscriptViewProps {
    transcript: string;
}

export default function TranscriptView({ transcript }: TranscriptViewProps) {
    const [searchTerm, setSearchTerm] = useState("");

    const highlightText = (text: string, highlight: string) => {
        if (!highlight.trim()) return text;
        const parts = text.split(new RegExp(`(${highlight})`, "gi"));
        return (
            <span>
                {parts.map((part, i) =>
                    part.toLowerCase() === highlight.toLowerCase() ? (
                        <mark key={i} className="bg-yellow-200 text-slate-900 rounded-sm px-0.5">
                            {part}
                        </mark>
                    ) : (
                        part
                    )
                )}
            </span>
        );
    };

    return (
        // Added max-h-screen or parent-height constraint for better UX
        <div className="flex flex-col h-full bg-white rounded-2xl md:rounded-3xl border border-slate-200 overflow-hidden shadow-sm transition-all">

            {/* Header: Stacked on mobile, row on desktop */}
            <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
                <h3 className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-500">
                    Video Transcript
                </h3>

                {/* Responsive Search Input */}
                <div className="relative w-full sm:w-1/2 lg:w-1/3">
                    <input
                        type="text"
                        placeholder="Search transcript..."
                        className="w-full text-xs border border-slate-200 rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Scrollable Content: Enhanced typography for readability */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-white custom-scrollbar">
                <div className="text-xs md:text-sm leading-loose text-slate-600 font-sans whitespace-pre-wrap">
                    {searchTerm ? highlightText(transcript, searchTerm) : transcript}
                </div>
            </div>

            {/* Footer Info: Subtle and centered */}
            <div className="p-3 bg-slate-50 border-t border-slate-100 text-[9px] md:text-[10px] text-center text-slate-400">
                Processed via Supadata • Used for context-aware embeddings
            </div>
        </div>
    );
}