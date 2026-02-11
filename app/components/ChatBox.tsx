"use client";
import { useState, useEffect, useRef } from "react";
import EvidenceCard from "./EvidenceCard"; // Importing your modernized card

export default function ChatBox({ videoId }: { videoId: string }) {
    const [messages, setMessages] = useState<any[]>([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

    const scrollToBottom = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({
                top: scrollContainerRef.current.scrollHeight,
                behavior: "smooth",
            });
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    const askQuestion = async () => {
        if (!input.trim() || loading) return;
        const userQuery = input;
        setInput("");
        setLoading(true);
        setMessages((prev) => [...prev, { role: "user", content: userQuery }]);

        try {
            const res = await fetch(`${API_BASE_URL}/transcript/ask?video_id=${videoId}&question=${encodeURIComponent(userQuery)}`);
            if (!res.ok) throw new Error("Failed");
            const data = await res.json();
            setMessages((prev) => [...prev, { role: "ai", content: data.answer, evidence: data.evidence }]);
        } catch (err) {
            setMessages((prev) => [...prev, { role: "ai", content: "Error connecting to AI server." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-[#F8FAFC] overflow-hidden">
            {/* Header: Sticky and Blur */}
            <div className="px-4 md:px-6 py-4 border-b border-slate-200 bg-white/80 backdrop-blur-md z-10">
                <h3 className="text-xs md:text-sm font-semibold text-slate-700">Video Assistant</h3>
            </div>

            {/* Chat Messages: Responsive Padding */}
            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
                {messages.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center space-y-2 opacity-40 text-center px-4">
                        <div className="p-4 bg-slate-100 rounded-full italic text-[11px] md:text-xs">
                            👋 Ask a question about the video...
                        </div>
                    </div>
                )}

                {messages.map((msg, i) => (
                    <MessageBubble key={i} msg={msg} />
                ))}

                {loading && (
                    <div className="flex gap-1.5 p-3 md:p-4 bg-white border border-slate-200 rounded-2xl w-16 shadow-sm">
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" />
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                )}
            </div>

            {/* Input Area: Larger Tap Targets for Mobile */}
            <div className="p-4 md:p-6 bg-white border-t border-slate-200">
                <div className="flex gap-2 md:gap-3 items-center bg-slate-50 p-1.5 md:p-2 rounded-2xl border border-slate-200 focus-within:ring-4 focus-within:ring-blue-100 focus-within:border-blue-400 focus-within:bg-white transition-all">
                    <input
                        className="flex-1 bg-transparent px-3 py-2 text-sm md:text-base outline-none text-slate-700 placeholder:text-slate-400 min-w-0"
                        placeholder="Ask something..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && askQuestion()}
                    />
                    <button
                        onClick={askQuestion}
                        disabled={loading}
                        className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white px-4 md:px-6 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all disabled:opacity-50 whitespace-nowrap"
                    >
                        {loading ? "..." : "Send"}
                    </button>
                </div>
            </div>
        </div>
    );
}

const MessageBubble = ({ msg }: { msg: any }) => {
    const [showEvidence, setShowEvidence] = useState(false);
    const isAi = msg.role === "ai";

    return (
        <div className={`flex flex-col ${!isAi ? "items-end" : "items-start"} mb-2 w-full`}>
            {/* The Main Answer Card: Slightly wider on mobile (90%) */}
            <div className={`max-w-[90%] md:max-w-[85%] p-3 md:p-4 rounded-2xl text-[13px] md:text-sm shadow-sm transition-all duration-300 ${!isAi
                ? "bg-blue-600 text-white rounded-tr-none"
                : "bg-white border border-slate-200 text-slate-800 rounded-tl-none"
                }`}>
                {msg.content}

                {isAi && msg.evidence && msg.evidence.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-100">
                        <button
                            onClick={() => setShowEvidence(!showEvidence)}
                            className="text-[10px] md:text-[11px] font-bold text-blue-500 hover:text-blue-700 uppercase tracking-wider flex items-center gap-1 transition-colors"
                        >
                            {showEvidence ? "✕ Hide Evidence" : "⊕ View Evidence"}
                        </button>

                        {showEvidence && (
                            <div className="mt-2 space-y-2 animate-in fade-in slide-in-from-top-1 duration-300">
                                {msg.evidence.map((chunk: any, idx: number) => (
                                    <EvidenceCard key={idx} content={chunk.content} />
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};