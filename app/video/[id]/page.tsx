"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import { usePolling } from "../../hooks/usePolling";
import ChatBox from "../../components/ChatBox";
import TranscriptView from "../../components/TranscriptView";

export default function VideoDashboard() {
    const { id } = useParams();
    const { status, progress, transcript } = usePolling(id);
    const [showScript, setShowScript] = useState(false);

    return (
        <div className="flex flex-col lg:flex-row min-h-screen bg-white overflow-x-hidden">

            {/* Left: Media Column */}
            <div className="w-full lg:w-1/2 p-4 md:p-8 border-b lg:border-r lg:border-b-0 border-slate-100 flex flex-col gap-6 overflow-y-auto">

                {/* Video Player */}
                <div className="aspect-video bg-black rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl">
                    <iframe
                        className="w-full h-full"
                        src={`https://www.youtube.com/embed/${id}`}
                        allowFullScreen
                    />
                </div>

                {/* Progress & Transcript Card */}
                <div className="p-5 md:p-6 bg-slate-50 rounded-3xl border border-slate-200 transition-all duration-500">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Index Status</span>
                        <span className="text-xs font-bold text-blue-600">
                            {status === 'completed' ? 'READY' : `${progress}%`}
                        </span>
                    </div>

                    <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-blue-600 transition-all duration-1000 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    {/* Transcript Section */}
                    {status === "completed" && (
                        <div className="mt-6 flex flex-col items-center">
                            <button
                                onClick={() => setShowScript(!showScript)}
                                className={`flex items-center gap-2 text-[11px] font-bold py-2.5 px-6 rounded-full border transition-all shadow-sm active:scale-95 ${showScript
                                    ? "bg-slate-800 border-slate-800 text-white"
                                    : "bg-white border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-200"
                                    }`}
                            >
                                {showScript ? (
                                    <><span>✕</span> Close Script</>
                                ) : (
                                    <><span>📄</span> View Original Script</>
                                )}
                            </button>

                            {/* Animated Transcript View */}
                            {showScript && (
                                <div className="w-full mt-5 animate-in fade-in zoom-in-95 slide-in-from-top-4 duration-300">
                                    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                                        <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                                            {/* We pass the actual transcript string here */}
                                            <TranscriptView transcript={transcript} />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Right: Chat Column */}
            <div className="w-full lg:w-1/2 bg-slate-50/30 flex flex-col h-[600px] lg:h-screen sticky top-0">
                {status === "completed" ? (
                    <ChatBox videoId={id as string} />
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-400 gap-4 p-10 text-center">
                        <div className="relative">
                            <div className="w-10 h-10 border-2 border-blue-100 rounded-full" />
                            <div className="w-10 h-10 border-t-2 border-blue-600 rounded-full animate-spin absolute top-0 left-0" />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-slate-700">Analyzing Content...</p>
                            <p className="text-xs text-slate-400 mt-1 max-w-[220px]">
                                We are processing the transcript into neural embeddings for your assistant.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}