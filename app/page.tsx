import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Mic, Globe2, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Simple Transparent Header */}
      <header className="absolute top-0 w-full flex items-center justify-between px-8 py-6 z-10">
        <div className="flex items-center gap-2">
          <Globe2 className="h-6 w-6 text-indigo-600" />
          <span className="text-xl font-bold tracking-tight text-zinc-900">Malayalam<span className="text-indigo-600">Tutor</span></span>
        </div>
        <nav className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">
            Log in
          </Link>
          <Link href="/dashboard">
            <Button className="bg-zinc-900 text-white hover:bg-zinc-800 rounded-full px-6">
              Get Started
            </Button>
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main>
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-8 flex flex-col items-center text-center overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-50 blur-3xl opacity-50 pointer-events-none" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-50 blur-3xl opacity-50 pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-medium mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Sparkles className="h-4 w-4" />
            <span>Powered by AI Pronunciation Analysis</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-zinc-900 tracking-tight max-w-4xl leading-tight mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700">
            Master Authentic <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-500">
              Malayalam Pronunciation
            </span>
          </h1>
          
          <p className="text-xl text-zinc-500 max-w-2xl mb-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            Stop struggling with textbook phonetics. Practice speaking with an interactive AI tutor that listens, understands, and helps you perfect your accent in real-time.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 animate-in fade-in zoom-in-95 duration-1000 delay-150">
            <Link href="/dashboard">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 h-14 px-8 text-lg rounded-full shadow-lg shadow-indigo-200 hover:-translate-y-1 transition-all">
                Start Learning for Free <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <p className="text-sm text-zinc-400 sm:ml-4">No credit card required.</p>
          </div>
        </section>

        {/* Feature Highlights */}
        <section className="py-24 bg-zinc-50 border-t border-zinc-100 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              
              {/* Feature 1 */}
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="h-16 w-16 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 mb-2 shadow-inner">
                  <Mic className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-zinc-900">Real-Time Voice Analysis</h3>
                <p className="text-zinc-500 leading-relaxed">
                  Speak directly into your browser. Our AI instantly evaluates your pitch, intonation, and syllable stress to give you actionable feedback.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="h-16 w-16 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 mb-2 shadow-inner">
                  <Globe2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-zinc-900">Built for Non-Natives</h3>
                <p className="text-zinc-500 leading-relaxed">
                  We don't just teach the script. We focus heavily on "Koottaksharangal" (conjuncts) where most non-native speakers get stuck.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="h-16 w-16 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 mb-2 shadow-inner">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-zinc-900">Structured Curriculum</h3>
                <p className="text-zinc-500 leading-relaxed">
                  Move seamlessly from foundational alphabets to complex vocabulary, sentence framing, and full paragraph fluency.
                </p>
              </div>

            </div>
          </div>
        </section>
      </main>

    </div>
  );
}