"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function VideoInput() {
    const [url, setUrl] = useState("");
    const [detectedId, setDetectedId] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

    const extractVideoId = (url: string) => {
        const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
        const match = url.match(regExp);
        return match && match[7].length === 11 ? match[7] : null;
    };

    useEffect(() => {
        const id = extractVideoId(url);
        setDetectedId(id);
    }, [url]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!detectedId) return;

        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/transcript/?video_id=${detectedId}`, {
                method: "POST",
                headers: { Accept: "application/json" },
            });

            if (response.ok) {
                router.push(`/video/${detectedId}`);
            } else {
                const errData = await response.json();
                alert(`Backend Error: ${errData.message || "Failed to process"}`);
            }
        } catch (err) {
            alert("Connection failed. Make sure FastAPI is running on port 8000.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6">
            <form
                onSubmit={handleSubmit}
                className="group relative flex flex-col md:flex-row gap-3 bg-white p-2.5 rounded-2xl shadow-2xl shadow-slate-200/50 border border-slate-200 focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-50 transition-all duration-300"
            >
                <div className="flex-1 flex items-center px-2">
                    {/* YouTube Icon SVG */}
                    <svg className="w-5 h-5 text-slate-400 group-focus-within:text-red-500 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Paste YouTube link here..."
                        className="w-full px-4 py-3 outline-none text-slate-700 text-base md:text-sm bg-transparent"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                    />
                </div>

                <button
                    disabled={loading || !detectedId}
                    className="relative overflow-hidden bg-slate-900 text-white px-8 py-4 md:py-3 rounded-xl font-semibold text-sm transition-all active:scale-[0.98] disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed hover:bg-slate-800"
                >
                    <span className={loading ? "opacity-0" : "opacity-100"}>
                        {loading ? "Analyzing..." : "Process Video"}
                    </span>

                    {loading && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        </div>
                    )}
                </button>
            </form>

            {/* Modern Status Badge */}
            <div className="h-8 flex items-center justify-center">
                {detectedId ? (
                    <div className="flex items-center gap-2 px-4 py-1.5 bg-green-50 border border-green-100 rounded-full animate-in zoom-in-95 duration-300">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        <p className="text-[12px] font-medium text-green-700">
                            Video Detected: <span className="font-mono font-bold">{detectedId}</span>
                        </p>
                    </div>
                ) : url.length > 5 ? (
                    <p className="text-[12px] font-medium text-slate-400 italic">Waiting for a valid URL...</p>
                ) : null}
            </div>
        </div>
    );
}