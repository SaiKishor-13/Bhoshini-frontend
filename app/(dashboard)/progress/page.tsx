import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Mic, BookOpen, BrainCircuit, Trophy } from "lucide-react";

export default function ProgressPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-zinc-900">Your Learning Journey</h1>
        <p className="text-zinc-500">Track your fluency, vocabulary, and pronunciation accuracy over time.</p>
      </header>

      {/* Main Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Core Fluency Card */}
        <Card className="border-indigo-100 shadow-md bg-gradient-to-br from-white to-indigo-50/50">
          <CardContent className="flex flex-col items-center justify-center p-8 text-center h-full gap-4">
            <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-white shadow-inner border-8 border-indigo-100">
              <span className="text-4xl font-extrabold text-indigo-600">85%</span>
              {/* Decorative progress ring simulated with CSS */}
              <svg className="absolute inset-0 h-full w-full -rotate-90 transform" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="46" fill="transparent" stroke="currentColor" strokeWidth="8" className="text-indigo-500" strokeDasharray="289" strokeDashoffset="43" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-zinc-900">Overall Fluency</h3>
              <p className="text-sm text-zinc-500 mt-1">You are speaking more naturally than 78% of beginners.</p>
            </div>
          </CardContent>
        </Card>

        {/* Skill Breakdown Card */}
        <Card className="border-zinc-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <BrainCircuit className="h-5 w-5 text-zinc-400" /> Skill Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span className="flex items-center gap-2 text-zinc-700"><Mic className="h-4 w-4 text-emerald-500"/> Pronunciation</span>
                <span className="text-zinc-900">92%</span>
              </div>
              <Progress value={92} className="h-2 bg-zinc-100 indicator-emerald" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span className="flex items-center gap-2 text-zinc-700"><BookOpen className="h-4 w-4 text-amber-500"/> Vocabulary</span>
                <span className="text-zinc-900">74%</span>
              </div>
              <Progress value={74} className="h-2 bg-zinc-100 indicator-amber" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span className="flex items-center gap-2 text-zinc-700"><Trophy className="h-4 w-4 text-indigo-500"/> Sentence Framing</span>
                <span className="text-zinc-900">88%</span>
              </div>
              <Progress value={88} className="h-2 bg-zinc-100" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Activity Graph Simulation */}
      <Card className="border-zinc-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Activity (Last 7 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between h-48 pt-4">
            {/* Simulating a bar chart with pure Tailwind */}
            {[40, 65, 30, 85, 100, 75, 90].map((height, i) => (
              <div key={i} className="flex flex-col items-center gap-2 w-1/12 group">
                <div className="w-full bg-indigo-100 rounded-t-md relative flex items-end justify-center transition-all hover:bg-indigo-200" style={{ height: '100%' }}>
                  <div 
                    className="w-full bg-indigo-600 rounded-t-md transition-all duration-500 group-hover:bg-indigo-500" 
                    style={{ height: `${height}%` }}
                  ></div>
                </div>
                <span className="text-xs text-zinc-400 font-medium">Day {i + 1}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

    </div>
  );
}