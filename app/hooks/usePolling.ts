import { useState, useEffect } from "react";

export function usePolling(videoId: string | string[] | undefined) {
    const [status, setStatus] = useState("idle");
    const [progress, setProgress] = useState(0);
    const [transcript, setTranscript] = useState(""); // 👈 Store the text here

    useEffect(() => {
        if (!videoId) return;

        const interval = setInterval(async () => {
            try {
                // We use your status API which now includes the transcript
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/transcript/status/${videoId}`);
                const data = await res.json();

                setStatus(data.status);
                setProgress(data.progress || 0);

                if (data.status === "completed") {
                    setTranscript(data.transcript || ""); // 👈 Save it when done
                    clearInterval(interval);
                }
            } catch (err) {
                console.error("Polling error:", err);
            }
        }, 2000);

        return () => clearInterval(interval);
    }, [videoId]);

    return { status, progress, transcript }; // 👈 Return it to the component
}