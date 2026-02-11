"use client";
import VideoInput from "./components/VideoInput";

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-50 via-white to-slate-100 flex flex-col items-center justify-between p-4 md:p-8">
      {/* Top Spacer to help center content vertically but allow footer at bottom */}
      <div className="hidden md:block" />

      <div className="max-w-3xl w-full flex flex-col items-center text-center space-y-10 py-12">
        {/* Hero Section */}
        <section className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter">
            Video<span className="text-red-600">QA</span>
          </h1>
          <p className="max-w-md mx-auto text-slate-600 text-base md:text-md leading-relaxed">
            Transform YouTube videos into interactive knowledge. Index transcripts and query content in seconds.
          </p>
        </section>

        {/* Input Component Container */}
        <div className="w-full bg-white p-2 md:p-4 rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100">
          <VideoInput />
        </div>

        {/* Features/Stats Subtle Row (Optional Polish) */}
        <div className="flex gap-8 text-xs font-medium text-slate-400 uppercase tracking-widest">
          <span>Fast Indexing</span>
          <span>•</span>
          <span>AI Powered</span>
          <span>•</span>
          <span>Deep Search</span>
        </div>
      </div>

      {/* Modern Professional Footer */}
      <footer className="w-full py-6 flex flex-col items-center gap-2">
        <div className="h-px w-12 bg-slate-200 mb-2" />
        <p className="text-sm font-medium text-slate-400">
          Developed by <span className="text-blue-600 font-semibold hover:text-blue-700 transition-colors cursor-default">Kashif Karim</span>
        </p>
      </footer>
    </main>
  );
}