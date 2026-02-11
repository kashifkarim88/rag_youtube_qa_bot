"use client";

export default function EvidenceCard({ content }: { content: string }) {
    return (
        <div className="group relative bg-blue-50/40 hover:bg-blue-50 border border-blue-100/50 p-3 md:p-4 rounded-xl transition-all duration-200">
            {/* Subtle Quote Icon or Indicator */}
            <div className="absolute top-3 left-2 w-1 h-4 bg-blue-300 rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />

            <p className="pl-3 text-[11px] md:text-[12px] leading-relaxed text-blue-800/80 italic font-medium">
                "{content}"
            </p>

            {/* Optional: Source Badge */}
            <div className="mt-2 pl-3 flex items-center gap-2">
                <span className="text-[9px] font-bold uppercase tracking-tighter text-blue-400 bg-blue-100/50 px-1.5 py-0.5 rounded">
                    Verified Source
                </span>
            </div>
        </div>
    );
}